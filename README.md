# JobConnect – MERN Stack Job Portal

A full-stack job portal built using the MERN stack that connects job seekers with recruiters. Candidates can discover and apply for jobs, recruiters can manage job postings and applicants, and administrators can monitor the platform.

**Live Demo:** https://jobconnect-opal.vercel.app/

**Backend API:** https://jobconnect-backend-otzm.onrender.com/

---
## Application Screenshots

### Home Page
![JobConnect Home Page](screenshots/homepage.png)

### Jobs Listing
![Jobs Listing](screenshots/jobs.png)

### Candidate Dashboard
![Candidate Dashboard](screenshots/candidate-dashboard.png)

### Recruiter Dashboard
![Recruiter Dashboard](screenshots/recruiter-dashboard.png)

---

## Project Overview

JobConnect is a role-based job portal designed to simplify the recruitment process.

It provides separate dashboards and functionality for three types of users:

- **Candidates:** Browse jobs, manage profiles, upload resumes and track applications.
- **Recruiters:** Create and manage job postings, review applicants and update application statuses.
- **Administrators:** Monitor users, jobs and applications through an admin dashboard.

## Features

### Candidate
- User registration and login.
- Browse and search available jobs.
- View detailed job information.
- Apply for jobs with a cover letter.
- Upload and download resumes.
- Manage candidate profile and skills.
- Track application statuses.

### Recruiter
- Recruiter authentication.
- Recruiter dashboard with statistics.
- Create, edit, close and manage job postings.
- View applicants for posted jobs.
- Download candidate resumes.
- Update application statuses.

### Administrator
- Admin dashboard.
- View total users and candidates.
- View recruiter statistics.
- Monitor job postings.
- Track total applications.
- Manage platform information.

### Security
- JWT-based authentication.
- Role-based authorization.
- Password hashing using bcryptjs.
- Protected API routes.
- Cloudinary authenticated resume storage.
- Short-lived signed resume download URLs.
- Automatic deletion of replaced resumes.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Icons | Lucide React |
| API Integration | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| File Upload | Multer |
| Cloud Storage | Cloudinary |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## Project Structure

```text
JobConnect/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── README.md
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database
- Cloudinary account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Aman9523/JobConnect.git
cd JobConnect
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Configure the frontend API base URL in `src/services/api.js` to point to your local backend API.

### 4. Open the Application

Visit:

```text
http://localhost:5173
```

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Resume Storage | Cloudinary |

## Future Improvements

- Email notifications for application updates.
- Advanced job filtering and sorting.
- Recruiter-candidate messaging.
- Job recommendations.
- Application analytics.
- Automated testing.

## Author

Developed as a full-stack MERN project to demonstrate practical skills in frontend development, backend development, database management, authentication, API integration and cloud deployment.

---

**JobConnect – Connecting Talent with Opportunities.**