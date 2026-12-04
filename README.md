# Campus2Career — Full-Stack MERN AI Career & ATS Platform

A sleek, full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) ATS resume analyzer and skill matcher with JWT authentication, PDF/DOCX parsing, and persistent scan history.

---

## Features

- **Authentication (Login / Sign Up)**:
  - Split-screen auth flow with Sign In, Create Account, and 1-click Demo Workspace access.
  - Password hashing with `bcryptjs` and session tokens with `jsonwebtoken` (JWT).
- **Clean Studio Workspace**:
  - Sidebar navigation with **ATS Workspace**, **Scan History**, **Recent Scans** quick switcher, and database status indicator.
  - Dual-mode resume input: Drag-and-drop **PDF / DOCX / TXT** upload (parsed server-side with `pdf-parse` and `mammoth`) or direct text paste.
  - Bento-grid ATS results dashboard: circular ATS score gauge, 4 weighted scoring pillars, matched/missing skills matrix, structural audit, AI recommendations, and exportable/printable reports.
- **MongoDB + Express Backend**:
  - `User` and `Analysis` Mongoose schemas (`server/models/`).
  - Protected REST API endpoints for auth, resume upload & scoring, and scan history CRUD.
  - Automatic local JSON fallback (`server/data/db.json`) if MongoDB is not running locally during development.

---

## Running the Full-Stack App

### 1. Configure Environment Variables
Edit `.env` (already created from `.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/promptforge_ats
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```
*(You can point `MONGODB_URI` to local MongoDB or a MongoDB Atlas connection string.)*

### 2. Start Both Backend & Frontend Together
```bash
npm run dev:all
```
- **Frontend (Vite + React)**: `http://localhost:5173`
- **Backend (Express API)**: `http://localhost:5000`

*(Or run separately: `npm run server` for backend and `npm run dev` for frontend.)*

---

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | API & database status check |
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Sign in and receive JWT |
| `POST` | `/api/auth/demo` | Public | Sign into demo workspace |
| `GET` | `/api/auth/me` | Bearer JWT | Get authenticated user profile |
| `POST` | `/api/analyze` | Bearer JWT | Upload/parse resume, compute ATS score & save |
| `GET` | `/api/analyses` | Bearer JWT | Fetch user's saved scan history |
| `GET` | `/api/analyses/:id` | Bearer JWT | Fetch a single saved scan |
| `DELETE` | `/api/analyses/:id` | Bearer JWT | Delete a saved scan |
