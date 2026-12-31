const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const c = require('../controllers/placementController');

const router = express.Router();

router.use(protect);

router.get('/profile', authorize('student'), c.profileGet);
router.put('/profile', authorize('student'), c.profileUpdate);

router.get('/company/me', authorize('recruiter'), c.companyGet);
router.post('/company', authorize('recruiter'), c.companySave);
router.get('/officer/companies', authorize('officer', 'admin'), c.companyListOfficer);
router.patch('/officer/companies/:id/status', authorize('officer', 'admin'), c.companyReview);
router.get('/officer/students', authorize('officer', 'admin'), c.studentListOfficer);

router.get('/jobs', c.jobList);
router.get('/jobs/mine', authorize('recruiter'), c.jobMine);
router.post('/jobs', authorize('recruiter'), c.jobCreate);
router.put('/jobs/:id', authorize('recruiter'), c.jobUpdate);
router.patch('/jobs/:id/close', authorize('recruiter'), c.jobClose);
router.get('/jobs/:id/eligibility', authorize('student'), c.jobEligibility);
router.post('/jobs/:id/apply', authorize('student'), c.applicationApply);
router.get('/officer/jobs', authorize('officer', 'admin'), c.jobListOfficer);
router.patch('/officer/jobs/:id/status', authorize('officer', 'admin'), c.jobReview);

router.get('/applications/mine', authorize('student'), c.applicationMine);
router.get('/applications/recruiter', authorize('recruiter'), c.applicationRecruiter);
router.patch('/applications/:id/status', authorize('recruiter'), c.applicationStatus);

router.get('/announcements', c.announcementList);
router.post('/announcements', authorize('officer', 'admin'), c.announcementCreate);
router.get('/drives', c.drivesList);
router.get('/interviews', c.interviewsList);
router.get('/notifications', c.notificationsList);
router.get('/dashboard', c.dashboard);

module.exports = router;
