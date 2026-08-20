import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Patient from './models/Patient.js';
import Doctor from './models/Doctor.js';
import Appointment from './models/Appointment.js';

dotenv.config({ path: '../.env' });

const app = express();
const port = process.env.PORT || 5000;

const doctors = [
  { id: 'doc-1', name: 'Dr. Anika Sharma', email: 'anika@medcareplus.com', specialisation: 'Cardiology', available: true },
  { id: 'doc-2', name: 'Dr. Marcus Lee', email: 'marcus@medcareplus.com', specialisation: 'Neurology', available: true },
  { id: 'doc-3', name: 'Dr. Sofia Patel', email: 'sofia@medcareplus.com', specialisation: 'Dermatology', available: false }
];
const appointments = [
  { id: 'apt-1', patientName: 'Alex Morgan', doctorName: 'Dr. Anika Sharma', date: '2026-08-24', timeSlot: '10:00 AM', status: 'confirmed', reason: 'Routine check-up' }
];

function requestLogger(req, res, next) {
  console.log(`[${req.method}] ${req.path} [${new Date().toISOString()}]`);
  next();
}

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get('/api/v1/appointments', (req, res) => res.status(200).json(appointments));
app.post('/api/v1/appointments', (req, res, next) => {
  try {
    const { patientName, doctorName, date, timeSlot, reason = '' } = req.body;
    if (!patientName || !doctorName || !date || !timeSlot) {
      return res.status(400).json({ error: 'patientName, doctorName, date and timeSlot are required' });
    }
    const appointment = {
      id: `apt-${appointments.length + 1}`,
      patientName, doctorName, date, timeSlot, reason, status: 'pending'
    };
    appointments.push(appointment);
    return res.status(201).json(appointment);
  } catch (error) {
    return next(error);
  }
});
app.get('/api/v1/doctors', (req, res) => res.status(200).json(doctors));

app.post('/api/v1/mongodb/validation-demo', async (req, res, next) => {
  try {
    const patient = new Patient(req.body);
    await patient.validate();
    return res.status(201).json({ message: 'Patient passed Mongoose validation', patient });
  } catch (error) {
    return next(error);
  }
});

app.use((error, req, res, next) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: 'Validation failed', details: Object.values(error.errors).map((item) => item.message) });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'A record with that unique value already exists' });
  }
  console.error(error.message);
  return res.status(500).json({ error: 'Internal server error' });
});

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.error(`MongoDB connection failed: ${error.message}`));
} else {
  console.log('MONGO_URI not set; running Task 3 API with in-memory data');
}

app.listen(port, () => console.log(`MedCare Plus API running on http://localhost:${port}`));

export { app, Patient, Doctor, Appointment };
