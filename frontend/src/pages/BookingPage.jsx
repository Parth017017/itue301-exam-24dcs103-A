import { useState } from 'react';
import { createAppointment } from '../api.js';

const initialForm = { patientName: '', doctorName: '', date: '', timeSlot: '', reason: '' };

export default function BookingPage() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedPatient, setSubmittedPatient] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setMessage('');
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await createAppointment(formData);
      setSubmittedPatient(formData.patientName);
      setMessage('Your appointment request has been received.');
      setFormData(initialForm);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <section className="booking-layout">
      <div className="booking-intro"><p className="eyebrow">A better next step</p><h1>Schedule your visit.</h1><p className="hero-text">Tell us a little about your preferred time and we will take it from there.</p>{submittedPatient && <p className="success-note">Thank you, {submittedPatient}.</p>}</div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>Patient name<input name="patientName" value={formData.patientName} onChange={handleChange} required /></label>
        <label>Doctor name<input name="doctorName" value={formData.doctorName} onChange={handleChange} required /></label>
        <div className="form-row"><label>Date<input type="date" name="date" value={formData.date} onChange={handleChange} required /></label><label>Time slot<input name="timeSlot" placeholder="10:00 AM" value={formData.timeSlot} onChange={handleChange} required /></label></div>
        <label>Reason for visit <span className="muted">(optional)</span><textarea name="reason" maxLength="300" value={formData.reason} onChange={handleChange} /></label>
        <button className="primary-button" type="submit">Request appointment</button>
        {message && <p className="success-note">{message}</p>}
        {error && <p className="error-message">{error}</p>}
      </form>
    </section>
  );
}
