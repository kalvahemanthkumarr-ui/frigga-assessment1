# PlaceMate - Campus Placement Management System

PlaceMate is a full-stack campus placement management platform built with React, Node.js, Express, MongoDB, and Mongoose. It provides separate workflows for students, recruiters, placement officers, and administrators.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement](#problem-statement)
3. [Project Objectives](#project-objectives)
4. [Key Features](#key-features)
5. [User Roles](#user-roles)
6. [Technologies Used](#technologies-used)
7. [System Architecture](#system-architecture)
8. [Project Folder Structure](#project-folder-structure)
9. [Database Models and Relationships](#database-models-and-relationships)
10. [Application Workflow](#application-workflow)
11. [Installation Instructions](#installation-instructions)
12. [Environment Variables](#environment-variables)
13. [Running the Application](#running-the-application)
14. [Demo Login Instructions](#demo-login-instructions)
15. [Application Screenshots](#application-screenshots)
16. [Testing and Verification](#testing-and-verification)
17. [Code0 AI IDE – Development Activities and Use Cases](#code0-ai-ide--development-activities-and-use-cases)
18. [AI-Assisted Development Experience](#ai-assisted-development-experience)
19. [Challenges and Resolution](#challenges-and-resolution)
20. [Known Limitations](#known-limitations)
21. [Future Enhancements](#future-enhancements)
22. [Conclusion](#conclusion)

---

## Project Overview

PlaceMate centralizes campus recruitment activities that are often handled through spreadsheets, email, and manual communication.

The implemented application includes:

- JWT-based authentication
- Role-based frontend routes and backend authorization
- Student profiles
- Recruiter company profiles
- Job creation and approval
- Student job eligibility checking
- Job applications and duplicate-application prevention
- Applicant status management
- Placement drives
- Interviews
- Announcements
- Notifications
- Live role-based database statistics

---

## Problem Statement

Manual placement processes can make it difficult to:

- Track job opportunities and application status
- Verify student eligibility
- Manage recruiter company information
- Prevent duplicate applications
- Maintain centralized placement records
- Monitor placement statistics

PlaceMate provides a centralized MERN-based system for these role-specific workflows.

---

## Project Objectives

- Provide separate dashboards and permissions for each user role
- Store placement data securely in MongoDB
- Use backend eligibility rules before accepting applications
- Prevent duplicate applications through database constraints
- Support company, job, application, interview, announcement, and notification records
- Provide clear loading, success, empty, and error states
- Keep the project understandable for a beginner MERN developer
- Use Code0 AI IDE for genuine development and documentation assistance

---

## Key Features

### Authentication

- Student and recruiter registration
- Login and logout
- Password hashing with bcrypt
- JWT authentication
- Protected React routes
- Backend role authorization
- Current-user retrieval

### Student Features

- Create and update a student profile
- Store academic details, skills, projects, certifications, and resume URL
- Browse approved opportunities
- Search jobs by title
- Apply for eligible jobs
- View application history and status
- View placement drives
- View interviews
- View notifications

### Recruiter Features

- Create and update a company profile
- Submit company details for placement-officer approval
- Create jobs
- View posted jobs
- Close jobs
- View applications
- Update applicant status

### Placement Officer and Admin Features

- View registered students
- View companies
- Approve or reject companies
- View and review job postings
- Approve or reject jobs
- Publish announcements
- View role-based dashboard statistics

---

## User Roles

| Role | Access |
|---|---|
| Student | Profile, opportunities, applications, drives, interviews, notifications |
| Recruiter | Company profile, jobs, and applicant management |
| Placement Officer | Student and company records, job approvals, announcements |
| Administrator | Officer/admin routes for overall platform records and approvals |

Public registration is restricted to student and recruiter roles. Officer and administrator accounts are created through a seed script.

---

## Technologies Used

| Area | Technology |
|---|---|
| Frontend | React.js, Vite, React Router, Axios |
| Styling | Plain CSS |
| State | React Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT and bcrypt |
| Validation | express-validator and Mongoose validators |
| Security Middleware | Helmet and CORS |
| Icons | lucide-react |
| Notifications | react-hot-toast |

No TypeScript, Tailwind CSS, Python, Next.js, PostgreSQL, or unrelated backend framework is used.

---

## System Architecture

```text
Browser / React Frontend
        |
        | Axios HTTP requests
        | Authorization: Bearer JWT
        v
Express REST API
        |
        | Routes -> Middleware -> Controllers -> Models
        v
MongoDB through Mongoose
```

### Backend Layers

- `routes/` map HTTP endpoints to controllers
- `middleware/` validates JWTs and role authorization
- `controllers/` implement request and business logic
- `models/` define Mongoose schemas and indexes
- `validators/` validate authentication request bodies
- `config/` configures the MongoDB connection
- `app.js` configures middleware and routes
- `server.js` starts the HTTP server

### Frontend Layers

- `pages/` contain role-specific screens
- `components/` contains reusable layout areas
- `context/` manages authentication state
- `services/` contains the configured Axios client
- `routes/` protects role-based navigation
- `App.jsx` contains the main application routes and dashboard components

---

## Project Folder Structure

```text
placemate/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── tests/
│   ├── uploads/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── docs/
│   └── code0-screenshots/
├── package.json
└── README.md
```

---

## Database Models and Relationships

The project contains the following Mongoose models:

| Model | Main References |
|---|---|
| `User` | Base account for all roles |
| `StudentProfile` | References `User` |
| `Company` | References recruiter `User` |
| `Job` | References recruiter `User` and `Company` |
| `Application` | References student `User`, job `Job`, and recruiter `User` |
| `Interview` | References application, student, recruiter, and company |
| `PlacementDrive` | References company, optional job, and creator |
| `Announcement` | References creator `User` |
| `Notification` | References optional recipient `User` |

### Important Relationships

- One student account has one `StudentProfile`.
- One recruiter owns one company profile.
- A recruiter can create multiple jobs.
- A job belongs to one company and one recruiter.
- One application belongs to one student and one job.
- The unique `{ student, job }` application index prevents duplicate applications.
- An interview is linked to an application and the involved users and company.
- A placement officer or admin creates announcements.

---

## Application Workflow

### Registration and Login

1. A user registers as a student or recruiter.
2. The backend validates the request.
3. bcrypt creates a password hash.
4. JWT authentication is issued.
5. The frontend stores the token locally.
6. Protected routes use the current user role.

### Job and Application Workflow

1. A recruiter submits company information.
2. A placement officer approves or rejects the company.
3. An approved recruiter creates a job.
4. The job starts in `pending` status.
5. A placement officer approves or rejects the job.
6. The approved job appears to eligible students.
7. The backend checks profile completeness and eligibility.
8. A student submits an application.
9. MongoDB prevents duplicate student/job applications.
10. The recruiter updates the application status.
11. The application can progress through applied, shortlisted, interview, selected, or rejected states.

---

## Installation Instructions

### Prerequisites

- Node.js
- npm
- MongoDB running locally or through MongoDB Atlas
- VS Code

### Clone and Install

```bash
git clone <your-repository-url>
cd placemate
npm install
npm install --prefix backend
npm install --prefix frontend
```

The root package uses `concurrently` to run the frontend and backend.

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The Vite frontend normally runs at `http://localhost:5173`.

---

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

The Express backend normally runs at `http://localhost:5000`.

For a one-process development command, run from the project root:

```bash
npm run dev
```

---

## MongoDB Configuration

Create `backend/.env` using `backend/.env.example`.

Local MongoDB default:

```text
MONGO_URI=mongodb://127.0.0.1:27017/placemate
```

MongoDB Atlas or another MongoDB deployment may also be used by setting `MONGO_URI` to that deployment connection string.

---

## Environment Variables

Backend example variables:

```text
PORT=5000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-long-random-secret>
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
OFFICER_EMAIL=<authorized-officer-email>
OFFICER_PASSWORD=<authorized-officer-password>
ADMIN_EMAIL=<authorized-admin-email>
ADMIN_PASSWORD=<authorized-admin-password>
```

Frontend example:

```text
VITE_API_URL=http://localhost:5000/api
```

Actual credentials and secrets must remain in the local `.env` file and must not be committed.

---

## Running the Application

1. Install root, frontend, and backend dependencies.
2. Configure `backend/.env`.
3. Configure `frontend/.env` if the API URL differs.
4. Start MongoDB.
5. Optionally create an officer/admin account:

   ```bash
   npm run seed:admin --prefix backend
   ```

6. Optionally create repeatable demo data:

   ```bash
   npm run seed:demo --prefix backend
   ```

7. Start both applications:

   ```bash
   npm run dev
   ```

8. Open `http://localhost:5173`.

---

## Demo Login Instructions

The demo seed creates student, recruiter, officer, and administrator accounts. Demo account emails are documented in the seed script and README source.

The demo password is managed inside the seed script. It should not be copied into public documentation or committed environment values. The college evaluator should use the password from the implementation notes supplied with the demonstration.

Officer/admin seed credentials must be supplied through environment variables and must not be treated as public demo credentials.

---

## Application Screenshots

No separate application screenshot set is guaranteed by the current repository evidence. Working application screenshots should be added here only after genuine browser testing.

Code0 development screenshots are documented in [Code0 AI IDE – Development Activities and Use Cases](#code0-ai-ide--development-activities-and-use-cases).

---

## Testing and Verification

### Available Commands

The root package provides:

```bash
npm run build
npm test
npm run dev
```

Backend tests use Node's test runner:

```bash
npm test --prefix backend
```

The current `backend/tests` directory contains no verified test implementation. Testing status should not be described as complete until test cases are run.

### Recommended Manual Verification

Test these major workflows in the browser:

1. Student registration and login
2. Recruiter registration and login
3. Protected route navigation
4. Student profile save
5. Recruiter company submission
6. Officer company approval
7. Recruiter job creation
8. Officer job approval
9. Student job search
10. Job eligibility rejection and acceptance
11. Successful application and duplicate application
12. Recruiter application-status update
13. Notification display
14. Placement drive, interview, and announcement display

Use Postman or a REST client for backend endpoint verification. Record the request, expected result, actual result, and pass/fail status.

---

# Code0 AI IDE – Development Activities and Use Cases

The following sections document only what is visible in the provided screenshots. They do not claim that the changes were completed or tested unless the screenshot itself demonstrates that outcome.

## Use Case 1

### Improve Student Registration Validation

**Problem statement:**  
The student registration workflow was identified as a validation improvement area. The visible requirement is to replace weak or generic handling with inline field errors, password confirmation, stronger password rules, and matching backend validation.

**Objective:**  
Use Code0 to inspect the registration implementation and produce a clear implementation approach for consistent frontend and backend validation.

**Code0 AI IDE usage:**  
The screenshot shows a Code0 task prompt asking the assistant to inspect the PlaceMate repository and implement improved registration validation. It also shows repository inspection tools being used to check project content.

**Implementation details:**  
The screenshot specifically identifies [Register.jsx](frontend/src/pages/auth/Register.jsx) as relevant to the frontend registration form. The proposed validation area includes password confirmation, inline errors, stronger password rules, and backend validation aligned with React behavior.

**Files or components involved, if identifiable:**

- `frontend/src/pages/auth/Register.jsx`
- `frontend/src/pages/auth/Auth.css`
- `backend/validators/authValidators.js`
- `backend/controllers/authController.js`

**Result and benefits:**  
The screenshot documents a planning and inspection phase. It demonstrates that Code0 was directed to inspect the repository before implementation. It does not provide verified evidence of final code or runtime testing.

**Relevant screenshot:**

![Code0 registration validation task and repository inspection](docs/code0-screenshots/use-case-1.png)

---

## Use Case 2

### Strengthen Student Profile Validation

**Problem statement:**  
The screenshot records a task for improving student profile validation, especially academic and identity fields that affect eligibility and profile completeness.

**Objective:**  
Define a consistent validation approach for CGPA, backlogs, graduation year, phone number, and resume URL in both React and Mongoose/Express code.

**Code0 AI IDE usage:**  
The screenshot shows Code0 analyzing a written implementation plan and proposing frontend and backend requirements. The assistant is shown reviewing the student registration validation context before continuing the broader profile-validation work.

**Implementation details:**  
The visible plan identifies:

- Password confirmation and inline registration errors
- Stronger password requirements
- Matching validation in frontend and backend
- The relevant registration component and authentication validation files

The screenshot is slightly inconsistent between the top task title and the generated plan: the title says "Strengthen student profile validation," but the visible plan describes "Improve Student Registration Validation." This README documents only the visible, verifiable content and does not claim that profile implementation was completed.

**Files or components involved, if identifiable:**

- `frontend/src/pages/auth/Register.jsx`
- `frontend/src/pages/auth/Auth.css`
- `backend/validators/authValidators.js`
- `backend/controllers/authController.js`

**Result and benefits:**  
The screenshot demonstrates Code0 plan generation and requirement clarification. It provides evidence of AI-assisted analysis but not final profile code or test evidence.

**Relevant screenshot:**

![Code0 profile validation task and written implementation plan](docs/code0-screenshots/use-case-2.png)

---

## Use Case 3

### Improve Student Job Search and Application Guidance

**Problem statement:**  
The student opportunity workflow needs clearer search, filtering, eligibility feedback, and duplicate application handling.

**Objective:**  
Use Code0 to understand the existing opportunity page and backend eligibility/application workflow before preparing an implementation approach.

**Code0 AI IDE usage:**  
The screenshot shows a task prompt for improving student job search and application guidance. Code0 is shown analyzing the existing codebase and writing an implementation plan titled "Improve Student Registration Validation," following a previous task context.

**Implementation details:**  
The visible task describes:

- Reviewing the existing PlaceMate codebase
- Understanding frontend and backend architecture
- Preparing registration-validation changes
- Reviewing relevant component structure

The screenshot does not show the completed search, eligibility, or application UI changes.

**Files or components involved, if identifiable:**

- `frontend/src/App.jsx`
- `backend/controllers/placementController.js`
- `backend/routes/placementRoutes.js`

**Result and benefits:**  
The screenshot demonstrates Code0-assisted codebase understanding and planning for a student workflow. A final implementation, test result, or UI result is not visible and is therefore not claimed.

**Relevant screenshot:**

![Code0 student job search and application guidance prompt](docs/code0-screenshots/use-case-3.png)

---

## Use Case 4

### Recruiter Job Posting Form – Codebase and API Analysis

**Problem statement:**  
The recruiter job posting workflow requires inspection of existing recruiter UI code and related job creation APIs.

**Objective:**  
Identify the recruiter job form, backend controller, and route behavior so future improvements can preserve existing approval and authorization logic.

**Code0 AI IDE usage:**  
The screenshot shows Code0 reading `placementController.js` and `placementRoutes.js`, listing student and recruiter frontend areas, and searching for recruiter-related files. It also shows the agent preparing to inspect the recruiter job posting form.

**Implementation details:**  
Visible analysis includes:

- Reading `backend/controllers/placementController.js`
- Reading `backend/routes/placementRoutes.js`
- Listing student frontend files
- Searching for recruiter-related frontend files
- Preparing to explore recruiter job posting behavior

**Files or components involved, if identifiable:**

- `backend/controllers/placementController.js`
- `backend/routes/placementRoutes.js`
- `frontend/src/App.jsx`
- Recruiter pages/components within the frontend source

**Result and benefits:**  
The screenshot provides evidence of repository analysis before a recruiter job-form modification. It does not demonstrate a completed form, successful build, API test, or browser result.

**Relevant screenshot:**

![Code0 recruiter job posting form codebase analysis](docs/code0-screenshots/use-case-4.png)

---

## AI-Assisted Development Experience

Code0 AI IDE was used as a VS Code development assistant to:

- Inspect the PlaceMate repository structure
- Identify relevant frontend, backend, route, controller, and model files
- Understand existing authentication and role-based workflows
- Clarify feature requirements
- Generate implementation plans
- Explore recruiter and student workflow areas

Prompts were provided in Code0 with the relevant task context and requested implementation rules. Generated plans and suggestions were intended to be reviewed against the real project files before code changes.

For a professional and reliable development workflow:

1. The project architecture should be inspected first.
2. Relevant existing files should be read before editing.
3. Generated changes should be checked for compatibility with React, Express, Mongoose, and the existing UI.
4. Existing behavior should remain unchanged unless the task explicitly requests improvement.
5. Validation and authorization changes should be reviewed on both frontend and backend.
6. The application should be tested independently using the browser and API tools.

The provided screenshots demonstrate Code0 use for task planning and repository analysis. They do not independently prove that code was changed, builds passed, or API workflows were tested. Those activities require separate code diffs, terminal output, and browser/API evidence.

---

## Challenges and Resolution

### Role-specific navigation

PlaceMate uses protected routes and role checks. A user must be authorized both by the frontend route and the backend middleware.

### Duplicate applications

The `Application` model includes a compound unique index for student and job. The application controller also maps duplicate-key database errors to an HTTP conflict response.

### Eligibility consistency

Eligibility is calculated from the student profile and job requirements on the backend so frontend checks cannot be the only authority.

### Form validation consistency

Frontend validation improves usability, but backend validation remains necessary because API clients can bypass browser forms.

---

## Known Limitations

- Resume upload support is not implemented in the visible UI; the profile stores a resume URL.
- The current screenshot evidence does not demonstrate completed Code0 implementation or testing.
- The `backend/tests` directory does not contain a complete automated test suite.
- A verified set of application screenshots is not currently available in the repository.
- Recruiter interview scheduling behavior should be verified against the implemented route set.
- Deployment status is not claimed.

---

## Future Enhancements

- Add inline registration and profile validation
- Add resume file upload and file validation
- Improve job search by location and employment type
- Add recruiter-created interview scheduling UI
- Add notification read/unread controls
- Add profile completion percentage
- Add dashboard charts
- Add automated backend and frontend tests
- Add pagination for large job and applicant lists
- Add account and placement-record management for administrators
- Prepare deployment configuration

---

## Conclusion

PlaceMate demonstrates a role-based MERN campus placement workflow with JWT authentication, Mongoose models, Express APIs, React dashboards, eligibility checking, and application tracking.

The repository includes genuine Code0 AI IDE planning and codebase-analysis evidence. Additional code changes and test results should be documented only after they are independently verified in the VS Code environment.
