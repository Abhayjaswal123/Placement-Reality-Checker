# Placement Reality Checker (PRC)

A MERN stack platform where students share real placement experiences. Only verified placed students can post reviews after admin approval of placement proof.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, multer, Cloudinary
- **Frontend:** React (Vite), React Router, Axios, Tailwind CSS

## Project Structure

```
PRC/
├── backend/          # Express API
├── frontend/         # React app
├── POSTMAN_API_TESTING.md
└── README.md
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB running locally or Atlas URI
- Cloudinary account (for proof uploads)

### Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB, JWT secrets, Cloudinary, and admin credentials
npm install
npm run dev
```

Server runs at `http://localhost:5000`

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Default Admin (.env)

```
ADMIN_EMAIL=admin@prc.com
ADMIN_PASSWORD=Admin@123
```

Admin uses the same login page as students.

## Features

- Student registration and JWT auth (access + refresh tokens)
- Placement proof upload → admin approve/reject
- Verified students submit anonymous company reviews
- Admin moderates reviews before public display
- Company listing with search

See [POSTMAN_API_TESTING.md](./POSTMAN_API_TESTING.md) for full API examples.
