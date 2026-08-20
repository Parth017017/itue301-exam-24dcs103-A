import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Patient from './models/Patient.js';
import Doctor from './models/Doctor.js';
import Appointment from './models/Appointment.js';

dotenv.config({ path: '../.env' });

async function demonstrateMongoSchemas() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing. Create ../.env and set MONGO_URI.');
  }
  await mongoose.connect(process.env.MONGO_URI);
  const patient = await Patient.create({ name: 'Demo Patient', email: `demo-${Date.now()}@example.com`, bloodGroup: 'O+' });
  const doctor = await Doctor.create({ name: 'Demo Doctor', specialisation: 'General Medicine' });
  const appointment = await Appointment.create({ patientId: patient._id, doctorId: doctor._id, date: new Date(), timeSlot: '09:00 AM', reason: 'Demo appointment' });
  console.log('Created appointment with references:', appointment._id.toString());
  await mongoose.disconnect();
}

demonstrateMongoSchemas().catch((error) => {
  console.error('MongoDB demonstration failed:', error.message);
  process.exitCode = 1;
});
