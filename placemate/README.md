# PlaceMate - Campus Placement Management System

PlaceMate is a MERN campus recruitment platform for students, recruiters, placement officers and administrators.

## Current implementation

The implementation includes:
- React/Vite frontend with role-aware routes and dashboards
- Express REST APIs
- MongoDB/Mongoose integration
- Student and recruiter registration
- Login and JWT authentication
- Student profiles and resume links
- Recruiter company profiles and verification
- Job creation, approval, closing and search
- Eligibility checks and duplicate application prevention
- Applicant status and interview workflow
- Officer/admin company and job approval
- Placement announcements and live database dashboards

## Architecture

- `frontend/` contains the React application.
- `backend/` contains Express routes, controllers, models, middleware and services.
- MongoDB stores users and student profile data.
- React sends authenticated requests through Axios to Express.
- JWT identifies the logged-in user; role middleware authorizes protected actions.

## Run locally

1. Install dependencies:
   ```bash
   cd placemate/frontend && npm install
   cd ../backend && npm install
   cd .. && npm install
   ```
2. Copy the environment examples:
   - `backend/.env.example` to `backend/.env`
   - `frontend/.env.example` to `frontend/.env`
3. Start MongoDB and update `MONGO_URI`.
4. Optionally seed the officer and admin accounts by setting `OFFICER_EMAIL`,
   `OFFICER_PASSWORD`, `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then run:
   ```bash
   npm run seed:admin --prefix placemate/backend
   ```
4. Run both applications:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173`.

## Demo data

Run the safe, repeatable demo seed:

```bash
npm run seed:demo --prefix backend
```

All demo accounts use the password `PlaceMate@2027`.

- Students: names from Aarav Sharma through Ishita Kapoor; emails use the `.demo@placemate.edu` pattern.
- Recruiters: `priya.recruiter.demo@placemate.edu`, `vikram.recruiter.demo@placemate.edu`, `neha.recruiter.demo@placemate.edu`
- Officer: `officer.demo@placemate.edu`
- Admin: `admin.demo@placemate.edu`

## API base

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
