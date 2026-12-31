const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Announcement = require('../models/Announcement');
const StudentProfile = require('../models/StudentProfile');
const User = require('../models/User');
const PlacementDrive = require('../models/PlacementDrive');
const Interview = require('../models/Interview');
const Notification = require('../models/Notification');

const eligibilityCheck = (profile, job) => {
  const reasons = [];
  if (!profile || !profile.collegeName || !profile.registrationNumber || !profile.department ||
      !profile.graduationYear || profile.cgpa == null) {
    return { eligible: false, reasons: ['Complete your student profile before applying'] };
  }
  const e = job.eligibility || {};
  if (profile.cgpa < (e.minimumCgpa || 0)) reasons.push(`CGPA must be at least ${e.minimumCgpa}`);
  if ((profile.backlogs || 0) > (e.maximumBacklogs ?? 10)) reasons.push(`Backlogs exceed the allowed maximum of ${e.maximumBacklogs ?? 10}`);
  if (e.departments?.length && !e.departments.includes(profile.department)) reasons.push('Your department is not eligible');
  if (e.graduationYears?.length && !e.graduationYears.includes(profile.graduationYear)) reasons.push('Your graduation year is not eligible');
  return { eligible: reasons.length === 0, reasons };
};

exports.profileGet = async (req, res, next) => {
  try {
    let profile = await StudentProfile.findOne({ user: req.user._id });
    if (!profile) profile = await StudentProfile.create({ user: req.user._id });
    res.json({ profile });
  } catch (error) { next(error); }
};

exports.profileUpdate = async (req, res, next) => {
  try {
    const allowed = ['phone', 'collegeName', 'registrationNumber', 'department', 'graduationYear', 'cgpa', 'backlogs', 'skills', 'projects', 'certifications', 'resumeUrl'];
    const update = {};
    allowed.forEach((key) => { if (req.body[key] !== undefined) update[key] = req.body[key]; });
    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id }, update, { new: true, runValidators: true, upsert: true, setDefaultsOnInsert: true }
    );
    res.json({ message: 'Profile updated successfully', profile });
  } catch (error) { next(error); }
};

exports.companyGet = async (req, res, next) => {
  try {
    const company = await Company.findOne({ recruiter: req.user._id });
    res.json({ company });
  } catch (error) { next(error); }
};

exports.companySave = async (req, res, next) => {
  try {
    const allowed = ['name', 'website', 'industry', 'location', 'description'];
    const update = {};
    allowed.forEach((key) => { if (req.body[key] !== undefined) update[key] = req.body[key]; });
    if (!update.name) return res.status(400).json({ message: 'Company name is required' });
    const company = await Company.findOneAndUpdate(
      { recruiter: req.user._id }, { ...update, recruiter: req.user._id, status: 'pending' },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json({ message: 'Company details submitted for verification', company });
  } catch (error) { next(error); }
};

exports.studentListOfficer = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'student' }).select('name email createdAt').sort({ createdAt: -1 });
    const profiles = await StudentProfile.find({ user: { $in: users.map((user) => user._id) } });
    const profileByUser = new Map(profiles.map((profile) => [String(profile.user), profile]));
    res.json({
      students: users.map((user) => ({
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        profile: profileByUser.get(String(user._id)) || null,
      })),
    });
  } catch (error) { next(error); }
};

exports.companyListOfficer = async (req, res, next) => {
  try {
    const companies = await Company.find().populate('recruiter', 'name email').sort({ createdAt: -1 });
    res.json({ companies });
  } catch (error) { next(error); }
};

exports.companyReview = async (req, res, next) => {
  try {
    if (!['approved', 'rejected'].includes(req.body.status)) return res.status(400).json({ message: 'Status must be approved or rejected' });
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, rejectionReason: req.body.rejectionReason || '' },
      { new: true, runValidators: true }
    );
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json({ message: `Company ${req.body.status}`, company });
  } catch (error) { next(error); }
};

exports.jobList = async (req, res, next) => {
  try {
    const { search, location } = req.query;
    const now = new Date();
    const filter = { status: 'approved', $or: [{ deadline: null }, { deadline: { $exists: false } }, { deadline: { $gte: now } }] };
    if (search) filter.title = { $regex: search, $options: 'i' };
    if (location) filter.location = { $regex: location, $options: 'i' };
    const jobs = await Job.find(filter).populate('company', 'name location industry').sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (error) { next(error); }
};

exports.jobMine = async (req, res, next) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id }).populate('company', 'name status').sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (error) { next(error); }
};

exports.jobCreate = async (req, res, next) => {
  try {
    const company = await Company.findOne({ recruiter: req.user._id });
    if (!company) return res.status(400).json({ message: 'Create and submit your company profile first' });
    if (company.status !== 'approved') return res.status(403).json({ message: 'Your company must be approved before posting jobs' });
    if (!req.body.title?.trim() || !req.body.description?.trim()) {
      return res.status(400).json({ message: 'Job title and description are required' });
    }
    if (req.body.deadline && new Date(req.body.deadline) <= new Date()) {
      return res.status(400).json({ message: 'Application deadline must be in the future' });
    }
    const job = await Job.create({ ...req.body, recruiter: req.user._id, company: company._id, status: 'pending' });
    res.status(201).json({ message: 'Job submitted for placement officer approval', job });
  } catch (error) { next(error); }
};

exports.jobUpdate = async (req, res, next) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, recruiter: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.status === 'closed') return res.status(400).json({ message: 'A closed job cannot be edited' });
    const allowed = ['title', 'description', 'location', 'employmentType', 'salary', 'eligibility', 'deadline'];
    allowed.forEach((key) => { if (req.body[key] !== undefined) job[key] = req.body[key]; });
    await job.save();
    res.json({ message: 'Job updated successfully', job });
  } catch (error) { next(error); }
};

exports.jobClose = async (req, res, next) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, recruiter: req.user._id },
      { status: 'closed' }, { new: true }
    );
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ message: 'Job closed', job });
  } catch (error) { next(error); }
};

exports.jobListOfficer = async (req, res, next) => {
  try {
    const jobs = await Job.find().populate('company', 'name status').populate('recruiter', 'name email').sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (error) { next(error); }
};

exports.jobReview = async (req, res, next) => {
  try {
    if (!['approved', 'rejected'].includes(req.body.status)) return res.status(400).json({ message: 'Status must be approved or rejected' });
    const job = await Job.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ message: `Job ${req.body.status}`, job });
  } catch (error) { next(error); }
};

exports.jobEligibility = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    const profile = await StudentProfile.findOne({ user: req.user._id });
    res.json(eligibilityCheck(profile, job));
  } catch (error) { next(error); }
};

exports.applicationApply = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.status !== 'approved') return res.status(400).json({ message: 'This job is not open for applications' });
    if (job.deadline && new Date(job.deadline) <= new Date()) {
      return res.status(400).json({ message: 'The application deadline has passed' });
    }
    const profile = await StudentProfile.findOne({ user: req.user._id });
    const check = eligibilityCheck(profile, job);
    if (!check.eligible) return res.status(403).json({ message: 'You are not eligible for this job', reasons: check.reasons });
    const application = await Application.create({ student: req.user._id, job: job._id, recruiter: job.recruiter });
    res.status(201).json({ message: 'Application submitted successfully', application });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'You have already applied for this job' });
    next(error);
  }
};

exports.applicationMine = async (req, res, next) => {
  try {
    const applications = await Application.find({ student: req.user._id }).populate('job').sort({ createdAt: -1 });
    res.json({ applications });
  } catch (error) { next(error); }
};

exports.applicationRecruiter = async (req, res, next) => {
  try {
    const applications = await Application.find({ recruiter: req.user._id })
      .populate('student', 'name email')
      .populate('job', 'title status')
      .sort({ createdAt: -1 });
    const studentIds = applications.map((item) => item.student?._id).filter(Boolean);
    const profiles = await StudentProfile.find({ user: { $in: studentIds } });
    const profileByUser = new Map(profiles.map((profile) => [String(profile.user), profile]));
    res.json({ applications: applications.map((item) => ({
      ...item.toObject(),
      studentProfile: profileByUser.get(String(item.student?._id)) || null,
    })) });
  } catch (error) { next(error); }
};

exports.applicationStatus = async (req, res, next) => {
  try {
    if (!['applied', 'shortlisted', 'interview', 'selected', 'rejected'].includes(req.body.status)) {
      return res.status(400).json({ message: 'Invalid application status' });
    }
    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, recruiter: req.user._id },
      { status: req.body.status, interviewDate: req.body.interviewDate || null, notes: req.body.notes || '' },
      { new: true, runValidators: true }
    );
    if (!application) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application status updated', application });
  } catch (error) { next(error); }
};

exports.announcementList = async (req, res, next) => {
  try {
    const audienceFilter = [{ audience: 'all' }, { audience: req.user.role }];
    const announcements = await Announcement.find({ $or: audienceFilter }).sort({ createdAt: -1 });
    res.json({ announcements });
  } catch (error) { next(error); }
};

exports.announcementCreate = async (req, res, next) => {
  try {
    const announcement = await Announcement.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ message: 'Announcement published', announcement });
  } catch (error) { next(error); }
};

exports.drivesList = async (req, res, next) => {
  try {
    const drives = await PlacementDrive.find()
      .populate('company', 'name location')
      .populate('job', 'title status')
      .sort({ driveDate: 1 });
    res.json({ drives });
  } catch (error) { next(error); }
};

exports.interviewsList = async (req, res, next) => {
  try {
    const filter = req.user.role === 'student'
      ? { student: req.user._id }
      : req.user.role === 'recruiter'
        ? { recruiter: req.user._id }
        : {};
    const interviews = await Interview.find(filter)
      .populate('application')
      .populate('student', 'name email')
      .populate('company', 'name location')
      .populate('recruiter', 'name email')
      .sort({ scheduledAt: 1 });
    res.json({ interviews });
  } catch (error) { next(error); }
};

exports.notificationsList = async (req, res, next) => {
  try {
    const notifications = await Notification.find({
      $and: [
        { $or: [{ recipientRole: 'all' }, { recipientRole: req.user.role }, { recipient: req.user._id }] },
      ],
    }).sort({ createdAt: -1 });
    res.json({ notifications });
  } catch (error) { next(error); }
};

exports.dashboard = async (req, res, next) => {
  try {
    let stats = {};
    if (req.user.role === 'student') {
      const applications = await Application.find({ student: req.user._id });
      stats = {
        applications: applications.length,
        shortlisted: applications.filter((item) => item.status === 'shortlisted').length,
        selected: applications.filter((item) => item.status === 'selected').length,
        opportunities: await Job.countDocuments({ status: 'approved' }),
      };
    } else if (req.user.role === 'recruiter') {
      const [jobs, applications, company] = await Promise.all([
        Job.countDocuments({ recruiter: req.user._id }),
        Application.countDocuments({ recruiter: req.user._id }),
        Company.findOne({ recruiter: req.user._id }),
      ]);
      stats = { jobs, applications, companyStatus: company?.status || 'not-created' };
    } else {
      const [students, recruiters, companies, jobs, applications] = await Promise.all([
        User.countDocuments({ role: 'student' }),
        User.countDocuments({ role: 'recruiter' }),
        Company.countDocuments(),
        Job.countDocuments(),
        Application.countDocuments(),
      ]);
      stats = { students, recruiters, companies, jobs, applications };
    }
    res.json({ stats });
  } catch (error) { next(error); }
};
