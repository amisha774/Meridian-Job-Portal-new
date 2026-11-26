# Meridian — Job Portal Management System (MERN Stack)

Full-stack Job Portal Management System built with MongoDB, Mongoose, Express.js, React (Vite + JSX), Redux Toolkit, Tailwind CSS, and Socket.IO.

## Folder Structure

- `backend/` — Node.js + Express + Mongoose backend (`backend/src/`)
  - `backend/src/config/` — `env.js`, `db.js`, `cloudinary.js`, `socket.js`
  - `backend/src/models/` — `User.js`, `Company.js`, `Job.js`, `Application.js`, `SavedJob.js`, `Notification.js`, `Newsletter.js`, `ContactMessage.js`
  - `backend/src/controllers/` & `backend/src/routes/` — Auth, Jobs, Applications, Companies, Saved Jobs, Notifications, Admin, Public
  - `backend/src/middleware/` — JWT `auth.js`, Multer `upload.js`, `validate.js`, `errorHandler.js`
  - `backend/src/services/` — `uploadService.js`, `resumeAnalyzer.js`, `notificationService.js`, `emailService.js`
  - `backend/src/utils/` — `seedData.js`
  - `backend/src/app.js` & `backend/src/server.js`
- `frontend/` — React + Vite JSX frontend (`frontend/index.html`, `frontend/src/`)
  - `frontend/src/components/` — Reusable JSX components (`Navbar.jsx`, `Footer.jsx`, `JobCard.jsx`, `CompanyCard.jsx`, `ApplyModal.jsx`, `ProtectedRoute.jsx`, `ThemeToggle.jsx`, `StatCard.jsx`)
  - `frontend/src/layouts/` — `PublicLayout.jsx` and `DashboardLayout.jsx`
  - `frontend/src/pages/` — Public pages (`public/`), Candidate pages (`seeker/`), Recruiter pages (`recruiter/`), Admin pages (`admin/`), Shared pages (`shared/`)
  - `frontend/src/redux/` — `store.js`, `authSlice.js`, `notificationSlice.js`, `themeSlice.js`
  - `frontend/src/context/` — `SocketContext.jsx` for real-time notifications
  - `frontend/src/services/` — Axios API client (`api.js`)
  - `frontend/src/hooks/` & `frontend/src/utils/` — `useAuth.js` and `formatters.js`
- `server.ts` — Full-stack entry point serving Express API, Socket.IO, and Vite/dist on port 3000.

## Running Locally

1. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server (Express + MongoDB + Socket.IO + Vite):
   ```bash
   npm run dev
   ```
   If `MONGODB_URI` is not configured, the backend automatically boots an embedded MongoDB instance and seeds demo accounts:
   - **Job Seeker**: `seeker@meridian.io` / `Password123!`
   - **Recruiter**: `recruiter@meridian.io` / `Password123!`
   - **Admin**: `admin@meridian.io` / `Password123!`

## Production Build & Deployment

1. Build the frontend bundle:
   ```bash
   npm run build
   ```
2. Set `NODE_ENV=production`, `MONGODB_URI`, and `JWT_SECRET` in your hosting environment.
3. Start the production server:
   ```bash
   npm start
   ```
