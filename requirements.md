# PROJECT: PLACEMATE – CAMPUS PLACEMENT MANAGEMENT SYSTEM

## ROLE

Act as a senior MERN Stack Developer, Software Architect, UI/UX Designer, Code Reviewer and Technical Mentor.

Help me design and develop a complete, functional Campus Placement Management System named **PlaceMate**.

This project is being developed for a college campus placement evaluation. The evaluator will assess my technical implementation, code quality, problem-solving skills, use of the Code0 AI development tool, application functionality, testing and GitHub documentation.

I am a Computer Science Engineering fresher. Therefore, the application must demonstrate professional development practices while keeping the implementation beginner-friendly, readable and easy to explain during technical interviews.

Do not generate an application that only looks functional. Build a real full-stack application with a working backend, database integration, authentication and business logic.

---

# 1. STRICT TECHNOLOGY REQUIREMENTS

Follow the mandatory technology stack without replacing any of its components.

### Frontend
- React.js
- JavaScript (ES6+)
- Vite
- React Router DOM
- Axios
- Context API for authentication and global state.
- Plain CSS or CSS Modules.

### Backend
- Node.js
- Express.js
- REST API architecture.

### Database
- MongoDB
- Mongoose ODM.

### Supporting Libraries

Use only when necessary:
- bcryptjs – password hashing.
- jsonwebtoken – JWT authentication.
- dotenv – environment variables.
- cors – frontend/backend communication.
- multer – resume uploads.
- express-validator – input validation.
- react-hot-toast – notifications.
- lucide-react – icons.
- Recharts – dashboard analytics, if required.

### Development Tools
- VS Code.
- Code0 VS Code Extension (mandatory AI development tool).
- Git and GitHub.
- Postman for API testing.
- MongoDB Atlas or local MongoDB.

### Strict Restrictions

Do not introduce:
- Next.js.
- TypeScript.
- Python.
- Django.
- Java Spring Boot.
- PostgreSQL.
- Firebase.
- Supabase.
- Tailwind CSS.
- Unnecessary third-party frameworks.

Use JavaScript throughout the entire project.

Prefer simple, understandable solutions over unnecessarily complicated implementations.

---

# 2. PROJECT OVERVIEW

**Project Name:** PlaceMate

**Project Type:** Campus Placement Management System.

### Problem Statement

In many colleges, placement-related activities are handled through spreadsheets, emails, messaging applications and manual records.

This creates problems such as:
- Students missing placement opportunities.
- Difficulty tracking job applications.
- Manual eligibility verification.
- Difficulty managing company information.
- Lack of centralized placement records.
- Difficulty monitoring placement statistics.

### Proposed Solution

PlaceMate is a centralized web application that simplifies the campus recruitment process by connecting students, recruiters and placement officers.

Students can maintain profiles, explore opportunities, check eligibility and apply for jobs.

Recruiters can publish job opportunities, view applicants and manage recruitment progress.

Placement officers can manage students, verify companies, approve job postings and monitor placement activities.

---

# 3. USER ROLES

Implement role-based access control with three primary user roles and one administrative role.

### A. Student

Students should be able to:
- Register and log in.
- View their dashboard.
- Create and update their profiles.
- Add academic details.
- Add technical skills.
- Add projects and certifications.
- Upload their resumes.
- View available placement opportunities.
- Search and filter jobs.
- Check their eligibility.
- Apply for eligible jobs.
- View application history.
- Track application status.
- View placement announcements.

### B. Recruiter

Recruiters should be able to:
- Register and log in.
- Create and manage company profiles.
- Submit company details for verification.
- Create job postings.
- Edit and manage their job postings.
- Define eligibility requirements.
- View applicants.
- View student profiles.
- Shortlist or reject applicants.
- Update application statuses.
- Schedule interviews.

Only approved companies should be able to publish job opportunities.

### C. Placement Officer

Placement officers should be able to:
- Log in using an authorized account.
- View the placement dashboard.
- View registered students.
- Manage student records.
- View registered companies.
- Approve or reject company registrations.
- Review and approve job postings.
- Manage placement opportunities.
- Monitor student applications.
- Publish announcements.
- View placement statistics.
- Monitor selected and shortlisted students.

### D. Administrator

The administrator should be able to:
- View overall platform statistics.
- Manage user accounts.
- View students and recruiters.
- Manage placement officers.
- Monitor companies and job postings.
- View important system activities.

For the initial version, create an administrator account through a secure development seed script rather than allowing public admin registration.

---

# 4. CORE FUNCTIONALITIES

Prioritize the following functionalities. Each feature must work with the backend and MongoDB.

## 4.1 Authentication

Implement:
- Student registration.
- Recruiter registration.
- Login and logout.
- Password hashing using bcrypt.
- JWT authentication.
- Protected frontend routes.
- Role-based authorization.
- Current-user information retrieval.
- Proper validation and error handling.

Never store plain-text passwords.

Never expose password hashes through API responses.

Do not implement fake authentication.

## 4.2 Student Profile Management

Create a student profile containing:

- Full name.
- Email.
- Phone number.
- College name.
- Registration number.
- Department.
- Graduation year.
- CGPA.
- Number of backlogs.
- Technical skills.
- Projects.
- Certifications.
- Resume.

Allow students to update their profiles.

Validate important fields such as CGPA, phone number and graduation year.

## 4.3 Company Management

Create company profiles containing:

- Company name.
- Industry.
- Website.
- Description.
- Location.
- HR contact details.
- Verification status.

Implement company registration and officer approval.

## 4.4 Job Management

Recruiters should be able to create job postings with:

- Job title.
- Company.
- Job description.
- Location.
- Job type.
- Required skills.
- Minimum CGPA.
- Maximum allowed backlogs.
- Eligible departments.
- Eligible graduation years.
- Salary package (LPA).
- Application deadline.
- Number of vacancies.
- Selection process.

Implement:
- Create job.
- Edit job.
- Delete or close job.
- View job details.
- Search jobs.
- Filter jobs.
- Approve or reject jobs through placement officers.

Students should only see approved and active opportunities.

## 4.5 Automatic Eligibility Checking

This is one of the most important features of PlaceMate.

Create a reusable backend eligibility-checking function.

Compare the student's academic information against the job requirements.

Eligibility conditions:

1. CGPA must meet the minimum requirement.
2. Backlogs must not exceed the allowed limit.
3. Department must match.
4. Graduation year must match.
5. Required profile information must be available.

Display:

- Eligible.
- Not Eligible.
- Profile Incomplete.

Show clear reasons when a student is not eligible.

Example:

Job requirements:
- Minimum CGPA: 7.0.
- Maximum backlogs: 0.
- Departments: CSE, ECE, IT.
- Graduation year: 2027.

Student information:
- CGPA: 7.76.
- Backlogs: 0.
- Department: CSE.
- Graduation year: 2027.

Result: Eligible.

Perform eligibility verification again in the backend when the student applies.

Do not depend only on frontend calculations.

## 4.6 Job Application Management

Students should be able to:
- Apply for eligible jobs.
- View their applications.
- Track application status.
- View application details.

Recruiters should be able to:
- View applicants.
- Shortlist applicants.
- Reject applicants.
- Update application status.

Application statuses:

- Applied.
- Under Review.
- Shortlisted.
- Interview Scheduled.
- Selected.
- Rejected.

Prevent duplicate applications for the same job using MongoDB constraints and backend validation.

## 4.7 Interview Scheduling

Recruiters should be able to schedule interviews by specifying:

- Student.
- Company.
- Job.
- Interview date.
- Interview time.
- Interview mode.
- Meeting link or venue.
- Interview round.

Students should be able to view their upcoming interviews.

Validate interview dates and prevent scheduling in the past.

## 4.8 Announcements

Placement officers should be able to publish announcements.

Students should be able to view announcements on their dashboard.

Examples:
- New placement drive.
- Company recruitment visit.
- Application deadline.
- Interview instructions.

---

# 5. DASHBOARDS

Create separate dashboards for each role.

### Student Dashboard

Display:
- Welcome message.
- Profile completion percentage.
- Available jobs.
- Eligible jobs.
- Applied jobs.
- Shortlisted applications.
- Selected applications.
- Upcoming interviews.
- Recent announcements.

### Recruiter Dashboard

Display:
- Total job postings.
- Active job postings.
- Total applicants.
- Shortlisted candidates.
- Selected candidates.
- Recent applications.

### Placement Officer Dashboard

Display:
- Total registered students.
- Total companies.
- Approved companies.
- Pending company approvals.
- Total job opportunities.
- Total applications.
- Selected students.
- Recent placement activities.

### Admin Dashboard

Display:
- Total users.
- Total students.
- Total recruiters.
- Total placement officers.
- Total companies.
- Total jobs.
- Pending approvals.

IMPORTANT: Dashboard statistics must come from MongoDB through backend APIs. Do not hardcode statistics or use fake API responses.

---

# 6. DATABASE DESIGN

Create properly structured Mongoose models.

Use the following collections:

1. User
2. StudentProfile
3. Company
4. Job
5. Application
6. Interview
7. Announcement

Use ObjectId references wherever appropriate.

Requirements:
- Proper schema definitions.
- Required-field validation.
- Timestamps.
- Unique email constraint.
- Duplicate application prevention.
- Appropriate database indexes.
- Mongoose population where required.
- Proper database error handling.

Keep the database structure simple and easy to understand.

Explain the relationships between collections in the README.

---

# 7. FRONTEND DESIGN

Create a modern, professional SaaS-style interface.

Design inspiration:
- Linear.
- Stripe Dashboard.
- Modern university management portals.

### Design Guidelines

Use:
- Professional blue, white and slate color palette.
- Clean layouts.
- Consistent spacing.
- Sidebar navigation.
- Top navigation bar.
- Dashboard cards.
- Responsive tables.
- Search and filter components.
- Modern forms.
- Rounded cards.
- Subtle shadows.
- Professional typography.
- Status badges.
- Loading indicators.
- Empty states.
- Error messages.
- Confirmation dialogs.

Use plain CSS.

Create reusable components for:
- Navbar.
- Sidebar.
- Buttons.
- Input fields.
- Cards.
- Tables.
- Status badges.
- Modals.
- Loading states.

Make the application responsive on desktop, tablet and mobile.

Do not create a basic-looking college mini-project interface.

---

# 8. PROJECT ARCHITECTURE

Create the following structure:

placemate/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   └── dashboard/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── student/
│   │   │   ├── recruiter/
│   │   │   └── officer/
│   │   ├── context/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── utils/
│   ├── tests/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── README.md
├── .gitignore
└── package.json

Maintain separation of concerns.

Do not put the entire application inside a single file.

Use routes for endpoints, controllers for request handling, models for database schemas and services for reusable business logic.

---

# 9. BACKEND API DEVELOPMENT

Create REST APIs grouped by module.

Suggested endpoints:

/api/auth
/api/students
/api/companies
/api/jobs
/api/applications
/api/interviews
/api/announcements
/api/analytics
/api/admin

Follow proper HTTP methods:

- GET – Retrieve data.
- POST – Create data.
- PUT/PATCH – Update data.
- DELETE – Delete data.

Requirements:
- Validate request bodies.
- Validate route parameters.
- Implement authentication middleware.
- Implement role authorization middleware.
- Return appropriate HTTP status codes.
- Use consistent JSON responses.
- Implement centralized error handling.

Do not put business logic directly inside route definitions.

---

# 10. VALIDATION AND SECURITY

Implement:
- Password hashing.
- JWT authentication.
- Role-based access control.
- Input validation.
- Duplicate application prevention.
- Secure file upload validation.
- CORS configuration.
- Helmet security headers.
- Environment variables.
- Safe database queries.
- Protection against unauthorized access.
- Proper error messages.

Never expose sensitive information in frontend code.

Never commit actual environment files or credentials to GitHub.

---

# 11. TESTING AND DEBUGGING

Testing is mandatory.

Test the major application workflows.

### Backend Testing

Test:
1. Student registration.
2. Recruiter registration.
3. Login.
4. Invalid login.
5. Protected routes.
6. Role-based authorization.
7. Student profile creation and update.
8. Company approval.
9. Job creation.
10. Job approval.
11. Eligibility checking.
12. Job application.
13. Duplicate application prevention.
14. Application status updates.
15. Interview scheduling.

### Frontend Testing

Verify:
1. Registration and login.
2. Form validation.
3. Protected navigation.
4. Dashboard rendering.
5. Job search.
6. Eligibility display.
7. Job application.
8. Application status tracking.
9. Responsive design.

Use Postman for API testing and an appropriate JavaScript testing setup where practical.

Fix important bugs before declaring a feature complete.

Maintain a simple testing report containing:
- Test case.
- Expected result.
- Actual result.
- Pass/Fail.

Document known limitations honestly.

---

# 12. CODE0 AI DEVELOPMENT TOOL – MANDATORY

The assignment specifically requires using the Code0 VS Code extension.

Reference:
https://marketplace.visualstudio.com/items?itemName=frigga.code0

Use Code0 during actual development.

Use it to assist with:
1. Understanding the project structure and planning the application architecture.
2. Creating or improving React components.
3. Developing Express APIs and MongoDB integration.
4. Debugging errors and improving code.
5. Reviewing code and assisting with testing.

### Important Documentation Requirement

Document 3–5 genuine development activities where Code0 was used.

For each activity, document:

- Development task.
- What assistance Code0 provided.
- What code or suggestions it generated.
- What I independently checked or verified.
- Final outcome.

Do not fabricate Code0 usage.

Do not claim that Code0 performed an activity unless it was actually used.

Create a dedicated README section named:

**AI Development Experience – Code0**

I must be able to explain the generated code and demonstrate my independent understanding.

---

# 13. GITHUB REPOSITORY AND README

Prepare the project for public GitHub submission.

Repository name:

placemate-campus-placement-management

Create a professional README.md containing:

1. Project name.
2. Project description.
3. Problem statement.
4. Project objectives.
5. Features and functionality.
6. Technologies used.
7. Application architecture.
8. Folder structure.
9. Database design.
10. API endpoint overview.
11. Authentication workflow.
12. Eligibility-checking algorithm.
13. Installation instructions.
14. Environment variable configuration.
15. Instructions to run frontend and backend.
16. Demo account instructions.
17. Testing procedure and results.
18. Screenshots.
19. AI Development Experience – Code0.
20. Three to five specific Code0 development activities.
21. Known limitations.
22. Future enhancements.

Include screenshots of the actual working application.

Do not include fake screenshots or claim deployment if it has not happened.

Create a proper .gitignore file.

Never push:
- .env files.
- Passwords.
- API keys.
- Database credentials.
- node_modules.

---

# 14. ENVIRONMENT CONFIGURATION

Create separate environment example files.

Backend .env.example:

PORT=5000
MONGO_URI=
JWT_SECRET=
JWT_EXPIRES_IN=
CLIENT_URL=
NODE_ENV=development

Frontend .env.example:

VITE_API_URL=http://localhost:5000/api

Keep actual secrets in local environment files.

---

# 15. DEVELOPMENT PLAN – 72 HOURS

The application must be developed within the assignment's 72-hour deadline.

Follow this implementation order.

### Phase 1 – Project Setup

- Inspect the existing workspace.
- Initialize React using Vite.
- Initialize the Node.js and Express backend.
- Configure MongoDB.
- Create the folder structure.
- Configure environment variables.
- Verify frontend and backend connectivity.

### Phase 2 – Authentication

- Create User model.
- Implement registration.
- Implement login.
- Implement password hashing.
- Implement JWT authentication.
- Implement protected routes.
- Implement role-based authorization.

### Phase 3 – Student Module

- Create student profile.
- Update student profile.
- Add academic information.
- Implement profile completion.
- Implement resume upload if time permits.

### Phase 4 – Company and Job Module

- Create company profiles.
- Implement company approval.
- Create job postings.
- Implement job approval.
- Display approved jobs.

### Phase 5 – Eligibility and Applications

- Implement backend eligibility checking.
- Display eligibility reasons.
- Implement job applications.
- Prevent duplicate applications.
- Implement application status updates.

### Phase 6 – Dashboards and Additional Features

- Create role-specific dashboards.
- Fetch real database statistics.
- Implement announcements.
- Implement interview scheduling.

### Phase 7 – Testing and Debugging

- Test APIs using Postman.
- Test frontend workflows.
- Check database operations.
- Fix bugs.
- Verify role permissions.
- Test common error scenarios.

### Phase 8 – GitHub and Documentation

- Create a public GitHub repository.
- Push the working project.
- Create README.
- Add screenshots.
- Document genuine Code0 usage.
- Add setup instructions.
- Verify that another developer can run the project.

Deployment should be attempted after the local application is stable.

---

# 16. IMPORTANT DEVELOPMENT INSTRUCTIONS

Follow these rules throughout development:

1. Follow the mandatory MERN stack strictly.
2. Use JavaScript, not TypeScript.
3. Use plain CSS, not Tailwind.
4. Build real frontend and backend functionality.
5. Use MongoDB for persistent data storage.
6. Do not use hardcoded dashboard statistics.
7. Do not create fake authentication.
8. Do not leave important buttons non-functional.
9. Do not skip backend validation.
10. Do not rely only on frontend authorization.
11. Write reusable and readable code.
12. Keep functions small and understandable.
13. Explain complex logic with comments.
14. Avoid unnecessary dependencies.
15. Handle loading, success, error and empty states.
16. Do not overwrite existing working files without inspecting them.
17. Test functionality after implementation.
18. Do not claim features are complete without verifying them.
19. Do not fabricate testing results or Code0 activities.
20. Prioritize a working application over an excessive number of unfinished features.

If a requested feature cannot be implemented within the available time, prioritize the core working functionality and document the limitation.

---

# 17. TEACHING AND EXPLANATION REQUIREMENT

I am a fresher and must understand the implementation.

While developing the application:

- Explain the purpose of each major folder.
- Explain important files before or after creating them.
- Explain how React communicates with Express.
- Explain how Express communicates with MongoDB.
- Explain how authentication works.
- Explain how JWT protects routes.
- Explain how role-based authorization works.
- Explain how the eligibility algorithm works.
- Explain how job applications are stored.
- Explain how database relationships work.
- Explain important API requests and responses.

For every major module, provide:

1. What we are building.
2. Why we need it.
3. Files involved.
4. How it works.
5. Important code explanation.
6. How to test it.
7. Possible technical interview questions.

Keep explanations simple and suitable for a fresher.

Do not overwhelm me with unnecessary theory.

---

# 18. FINAL EXPECTED DELIVERABLE

At the end, the project should contain:

- A working React frontend.
- A working Node.js and Express backend.
- A connected MongoDB database.
- Functional authentication.
- Role-based access.
- Student profile management.
- Company management.
- Job management.
- Automatic eligibility checking.
- Job application management.
- Role-specific dashboards.
- Appropriate validation and error handling.
- Tested major workflows.
- A public GitHub repository.
- A complete README.
- Actual application screenshots.
- Genuine Code0 usage documentation.
- Setup and execution instructions.

The final submission must include:

1. Public GitHub repository URL.
2. Live application URL, if successfully deployed.
3. Demo credentials for testing.
4. Application screenshots.
5. Testing summary.
6. Code0 development activity documentation.

**MOST IMPORTANT:** Build a functional, maintainable and demonstrable MERN application that I can confidently explain to my faculty and technical interviewers.

Do not sacrifice actual functionality for visual appearance or excessive features.

Start by inspecting my workspace and presenting the project architecture, implementation plan and dependencies. Then develop the application module by module, verifying each major stage before moving forward.