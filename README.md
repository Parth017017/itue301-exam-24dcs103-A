# MedCare Plus Hospital Appointment System

Submission repository name: `itue301-exam-24dcs103-A`

A React and Express practical exam project for managing doctors, patients, and appointments.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and calls the backend at `http://localhost:5000/api/v1`. Set `VITE_API_URL` if the backend uses another URL.

## Backend

```bash
cd backend
npm install
npm start
```

The backend runs at `http://localhost:5000`. It includes the required in-memory appointment/doctor REST API and global request logging/error handling.

## MongoDB setup

Install MongoDB locally or use MongoDB Atlas. Copy `.env.example` to `.env` and set `MONGO_URI`. The Mongoose schemas are in `backend/models/`. To demonstrate a create operation with Patient, Doctor, and Appointment references, run:

```bash
cd backend
node mongo-demo.js
```

The server can still run the Task 3 in-memory API when `MONGO_URI` is not configured.

## Environment variables

- `MONGO_URI`: MongoDB connection string.
- `PORT`: Optional backend port; defaults to `5000`.
- `VITE_API_URL`: Optional frontend API base URL; defaults to `http://localhost:5000/api/v1`.

## API endpoints

- `GET /api/v1/appointments` returns all in-memory appointments.
- `POST /api/v1/appointments` creates an appointment and returns `201`.
- `GET /api/v1/doctors` returns all doctors.
- `POST /api/v1/mongodb/validation-demo` validates a Patient payload with Mongoose and returns meaningful validation errors.
