require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Announcement = require('../models/Announcement');
const PlacementDrive = require('../models/PlacementDrive');
const Interview = require('../models/Interview');
const Notification = require('../models/Notification');

const DEMO_PASSWORD = 'PlaceMate@2027';

async function upsertUser(data, passwordHash) {
  return User.findOneAndUpdate(
    { email: data.email.toLowerCase() },
    { $set: { ...data, email: data.email.toLowerCase(), password: passwordHash } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );
}

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);
    const counts = { accounts: 0, companies: 0, jobs: 0, profiles: 0, applications: 0, drives: 0, interviews: 0, announcements: 0, notifications: 0 };

    const studentData = [
      ['Aarav Sharma', 'aarav.sharma.demo@placemate.edu', 'CSE', 'PM2027001', 9.1, 0, ['JavaScript', 'React', 'Node.js', 'MongoDB']],
      ['Diya Patel', 'diya.patel.demo@placemate.edu', 'CSE', 'PM2027002', 8.7, 0, ['Python', 'Django', 'SQL', 'React']],
      ['Rohan Mehta', 'rohan.mehta.demo@placemate.edu', 'ECE', 'PM2027003', 8.4, 1, ['Embedded C', 'IoT', 'Python', 'MATLAB']],
      ['Sneha Iyer', 'sneha.iyer.demo@placemate.edu', 'IT', 'PM2027004', 9.3, 0, ['Java', 'Spring', 'SQL', 'React']],
      ['Kabir Singh', 'kabir.singh.demo@placemate.edu', 'CSE', 'PM2027005', 7.8, 1, ['C++', 'DSA', 'JavaScript', 'MongoDB']],
      ['Ananya Nair', 'ananya.nair.demo@placemate.edu', 'ECE', 'PM2027006', 8.9, 0, ['VLSI', 'Verilog', 'Python', 'MATLAB']],
      ['Arjun Reddy', 'arjun.reddy.demo@placemate.edu', 'MECH', 'PM2027007', 7.9, 2, ['AutoCAD', 'SolidWorks', 'Ansys']],
      ['Meera Gupta', 'meera.gupta.demo@placemate.edu', 'IT', 'PM2027008', 8.2, 0, ['UI/UX', 'Figma', 'React', 'CSS']],
      ['Vivaan Joshi', 'vivaan.joshi.demo@placemate.edu', 'CSE', 'PM2027009', 8.6, 0, ['Java', 'Android', 'Firebase', 'REST APIs']],
      ['Ishita Kapoor', 'ishita.kapoor.demo@placemate.edu', 'CSE', 'PM2027010', 9.0, 0, ['Machine Learning', 'Python', 'TensorFlow', 'SQL']],
    ];

    const students = [];
    for (let index = 0; index < studentData.length; index += 1) {
      const [name, email, department, registrationNumber, cgpa, backlogs, skills] = studentData[index];
      const user = await upsertUser({ name, email, role: 'student' }, passwordHash);
      counts.accounts += 1;
      students.push(user);
      await StudentProfile.findOneAndUpdate(
        { user: user._id },
        {
          $set: {
            phone: `987654${String(index + 321).padStart(4, '0')}`,
            collegeName: 'National Institute of Technology, Bengaluru',
            registrationNumber,
            department,
            graduationYear: 2027,
            cgpa,
            backlogs,
            skills,
            projects: [
              { title: `${department} Innovation Project`, description: 'A complete academic project demonstrating practical technical skills.', technologies: skills.slice(0, 3), link: 'https://github.com/demo/project' },
            ],
            certifications: ['AWS Cloud Practitioner', 'Internship Completion Certificate'],
            resumeUrl: `https://example.com/resumes/${registrationNumber}.pdf`,
          },
        },
        { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
      );
      counts.profiles += 1;
    }

    const recruiterData = [
      ['Priya Kapoor', 'priya.recruiter.demo@placemate.edu', 'demo-recruiter-priya'],
      ['Vikram Bansal', 'vikram.recruiter.demo@placemate.edu', 'demo-recruiter-vikram'],
      ['Neha Menon', 'neha.recruiter.demo@placemate.edu', 'demo-recruiter-neha'],
    ];
    const recruiters = [];
    for (const [name, email] of recruiterData) {
      const user = await upsertUser({ name, email, role: 'recruiter' }, passwordHash);
      recruiters.push(user);
      counts.accounts += 1;
    }

    const officer = await upsertUser({ name: 'Dr. Sanjay Rao', email: 'officer.demo@placemate.edu', role: 'officer' }, passwordHash);
    counts.accounts += 1;
    const admin = await upsertUser({ name: 'PlaceMate Administrator', email: 'admin.demo@placemate.edu', role: 'admin' }, passwordHash);
    counts.accounts += 1;

    const companyData = [
      ['demo-company-infosys', 'Infosys Technologies', 'https://www.infosys.com', 'Information Technology', 'Bengaluru, Karnataka', 'Global digital and consulting services company.', 0],
      ['demo-company-tcs', 'Tata Consultancy Services', 'https://www.tcs.com', 'Information Technology', 'Chennai, Tamil Nadu', 'Enterprise technology, consulting and digital transformation company.', 1],
      ['demo-company-zoho', 'Zoho Corporation', 'https://www.zoho.com', 'Software Product', 'Tenkasi, Tamil Nadu', 'Cloud software products for businesses around the world.', 2],
      ['demo-company-ltts', 'L&T Technology Services', 'https://www.ltts.com', 'Engineering Services', 'Mysuru, Karnataka', 'Engineering and technology services across multiple industries.', 0],
      ['demo-company-atlassian', 'Atlassian India', 'https://www.atlassian.com', 'Software Product', 'Bengaluru, Karnataka', 'Collaboration and productivity software for modern teams.', 1],
    ];
    const companies = [];
    for (const [key, name, website, industry, location, description, recruiterIndex] of companyData) {
      const company = await Company.findOneAndUpdate(
        { name },
        { $set: { recruiter: recruiters[recruiterIndex]._id, name, website, industry, location, description, status: 'approved' } },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
      );
      companies.push(company);
      counts.companies += 1;
      company.demoKey = key;
    }

    const jobDefinitions = [
      ['Software Development Engineer', 'Build scalable web applications and REST services.', 'Bengaluru', 'full-time', '12 LPA', 7.5, 2, ['CSE', 'IT'], [2027], ['Java', 'JavaScript', 'SQL'], 0],
      ['Graduate Engineer Trainee', 'Join a structured training program and deliver enterprise software projects.', 'Chennai', 'full-time', '7 LPA', 7.0, 3, ['CSE', 'IT', 'ECE'], [2027], ['Java', 'Python', 'SQL'], 1],
      ['Full Stack Developer Intern', 'Develop and test React and Node.js features for Zoho cloud products.', 'Tenkasi', 'internship', '₹35,000/month', 8.0, 1, ['CSE', 'IT'], [2027], ['JavaScript', 'React', 'Node.js'], 2],
      ['Embedded Systems Engineer', 'Work on embedded software and IoT communication modules.', 'Mysuru', 'full-time', '9 LPA', 7.5, 2, ['ECE', 'CSE'], [2027], ['Embedded C', 'IoT', 'Python'], 3],
      ['UI/UX Engineering Intern', 'Create accessible and polished product experiences.', 'Bengaluru', 'internship', '₹30,000/month', 7.0, 2, ['CSE', 'IT'], [2027], ['Figma', 'React', 'CSS'], 4],
      ['Data Analyst', 'Analyze placement and business datasets to produce actionable insights.', 'Bengaluru', 'full-time', '10 LPA', 8.0, 1, ['CSE', 'IT'], [2027], ['SQL', 'Python', 'Excel'], 0],
      ['Backend Engineer', 'Design reliable APIs and database layers for enterprise platforms.', 'Chennai', 'full-time', '14 LPA', 8.0, 1, ['CSE', 'IT'], [2027], ['Node.js', 'MongoDB', 'REST APIs'], 1],
      ['Quality Assurance Engineer', 'Automate tests and improve product release quality.', 'Tenkasi', 'full-time', '8 LPA', 7.5, 2, ['CSE', 'IT', 'ECE'], [2027], ['Selenium', 'JavaScript', 'Postman'], 2],
      ['Mechanical Design Engineer', 'Create and validate mechanical components using CAD tools.', 'Mysuru', 'full-time', '6 LPA', 7.0, 3, ['MECH'], [2027], ['AutoCAD', 'SolidWorks'], 3],
      ['Machine Learning Engineer', 'Build and evaluate machine learning models for production use.', 'Bengaluru', 'full-time', '16 LPA', 8.5, 0, ['CSE', 'IT'], [2027], ['Python', 'TensorFlow', 'SQL'], 4],
    ];
    const jobs = [];
    for (let index = 0; index < jobDefinitions.length; index += 1) {
      const [title, description, location, employmentType, salary, minimumCgpa, maximumBacklogs, departments, graduationYears, requiredSkills, companyIndex] = jobDefinitions[index];
      const company = companies[companyIndex];
      const recruiter = recruiters[[0, 1, 2, 0, 1, 0, 1, 2, 0, 1][index]];
      const job = await Job.findOneAndUpdate(
        { title, company: company._id },
        {
          $set: {
            recruiter: recruiter._id,
            company: company._id,
            title,
            description,
            requiredSkills,
            location,
            employmentType,
            salary,
            eligibility: { minimumCgpa, maximumBacklogs, departments, graduationYears },
            status: index === 8 ? 'closed' : index === 9 ? 'pending' : 'approved',
            deadline: new Date(index === 8 ? '2027-01-15T23:59:59Z' : '2027-03-31T23:59:59Z'),
          },
        },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
      );
      jobs.push(job);
      counts.jobs += 1;
    }

    const applicationPairs = [
      [0,0,'selected'], [0,5,'shortlisted'], [0,9,'interview'], [1,0,'applied'], [1,6,'shortlisted'],
      [2,3,'interview'], [2,1,'applied'], [3,6,'selected'], [3,0,'shortlisted'], [4,1,'applied'],
      [4,5,'rejected'], [5,3,'applied'], [6,8,'rejected'], [7,2,'shortlisted'], [9,9,'applied'],
    ];
    const applications = [];
    for (const [studentIndex, jobIndex, status] of applicationPairs) {
      const student = students[studentIndex];
      const job = jobs[jobIndex];
      const application = await Application.findOneAndUpdate(
        { student: student._id, job: job._id },
        { $set: { student: student._id, job: job._id, recruiter: job.recruiter, status, notes: status === 'rejected' ? 'Profile did not meet the final screening criteria.' : 'Application reviewed by the demo recruitment team.' } },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
      );
      applications.push(application);
      counts.applications += 1;
    }

    const officerId = officer._id;
    const driveSpecs = [
      ['Infosys 2027 Campus Drive', 0, 0, '2027-02-10T09:00:00Z', '2027-02-02T23:59:59Z', 'online coding assessment and technical interviews'],
      ['TCS National Placement Drive', 1, 1, '2027-02-15T09:30:00Z', '2027-02-07T23:59:59Z', 'aptitude, coding and HR interview rounds'],
      ['Zoho Campus Recruitment', 2, 2, '2027-02-22T10:00:00Z', '2027-02-14T23:59:59Z', 'project discussion and technical evaluation'],
      ['LTTS Engineering Pool Drive', 3, 3, '2027-03-01T09:00:00Z', '2027-02-20T23:59:59Z', 'core engineering and domain interview rounds'],
      ['Atlassian Product Engineering Drive', 4, 9, '2027-03-08T10:30:00Z', '2027-02-28T23:59:59Z', 'technical coding and system design rounds'],
    ];
    const drives = [];
    for (const [name, companyIndex, jobIndex, driveDate, registrationDeadline, description] of driveSpecs) {
      const company = companies[companyIndex];
      const job = jobs[jobIndex];
      const drive = await PlacementDrive.findOneAndUpdate(
        { name },
        { $set: {
          name, company: company._id, job: job._id, driveDate: new Date(driveDate),
          registrationDeadline: new Date(registrationDeadline), description,
          eligibility: job.eligibility,
          status: 'scheduled',
          createdBy: officerId,
        } },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
      );
      drives.push(drive);
      counts.drives += 1;
    }

    const interviewSpecs = [
      [0, 'Technical Round 1', '2027-02-12T10:00:00Z', 'in-person', 'Infosys Campus Interview Center, Bengaluru'],
      [2, 'Embedded Systems Technical Round', '2027-02-18T11:00:00Z', 'online', null],
      [3, 'System Design Interview', '2027-02-20T14:00:00Z', 'online', null],
      [7, 'Backend Coding Round', '2027-02-22T15:00:00Z', 'online', null],
    ];
    for (let index = 0; index < interviewSpecs.length; index += 1) {
      const [applicationIndex, round, scheduledAt, mode, location] = interviewSpecs[index];
      const application = applications[applicationIndex];
      const job = await Job.findById(application.job);
      const company = await Company.findById(job.company);
      await Interview.findOneAndUpdate(
        { application: application._id, round },
        { $set: {
          application: application._id,
          student: application.student,
          company: company._id,
          recruiter: application.recruiter,
          round,
          scheduledAt: new Date(scheduledAt),
          mode,
          location,
          meetingLink: mode === 'online' ? `https://meet.example.com/placemate/interview-${index + 1}` : undefined,
          status: 'scheduled',
        } },
        { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
      );
      counts.interviews += 1;
    }

    const announcementSpecs = [
      ['Infosys campus drive registration is open', 'Eligible students can register for the Infosys 2027 campus drive before February 2.'],
      ['Resume verification drive', 'Placement cell will verify student resumes during the academic counseling session.'],
      ['TCS aptitude preparation session', 'A placement preparation session is scheduled for all registered students.'],
      ['Zoho internship applications shortlisted', 'Shortlisted students will receive their technical interview schedule by email.'],
      ['Mock interview week', 'Mock interviews for final-year students begin next week. Please keep profiles updated.'],
    ];
    for (let index = 0; index < announcementSpecs.length; index += 1) {
      await Announcement.findOneAndUpdate(
        { title: announcementSpecs[index][0] },
        { $set: { title: announcementSpecs[index][0], message: announcementSpecs[index][1], audience: 'all', createdBy: officerId } },
        { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
      );
      counts.announcements += 1;
    }

    const notificationSpecs = [
      ['demo-notification-student-drives', 'student', null, 'Upcoming placement drives', 'Four placement drives are available for eligible students.'],
      ['demo-notification-recruiter-applications', 'recruiter', null, 'Applications received', 'Demo applicant records are available in your recruiter dashboard.'],
      ['demo-notification-officer-approvals', 'officer', null, 'Pending review items', 'Review new company and job approval requests.'],
      ['demo-notification-admin-overview', 'admin', null, 'Platform data ready', 'Demo placement records are available for evaluation.'],
    ];
    for (const [key, recipientRole, recipient, title, message] of notificationSpecs) {
      await Notification.findOneAndUpdate(
        { key },
        { $set: { key, recipientRole, recipient, title, message, read: false } },
        { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
      );
      counts.notifications += 1;
    }

    console.log(JSON.stringify(counts));
  } catch (error) {
    console.error(`Demo seed failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
