import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAppointments } from '../api.js';
import AppointmentCard from '../components/AppointmentCard.jsx';

export default function HomePage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getAppointments()
      .then(setAppointments)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Private care, thoughtfully arranged</p>
          <h1>Healthcare that makes room for you.</h1>
          <p className="hero-text">Connect with trusted specialists and manage your next visit in a few simple steps.</p>
          <Link className="primary-button" to="/booking">Book a visit</Link>
        </div>
        <div className="hero-mark" aria-hidden="true"><span>+</span></div>
      </section>

      <section className="section-heading">
        <div>
          <p className="eyebrow">Your care plan</p>
          <h2>Upcoming appointments</h2>
        </div>
        <Link className="text-link" to="/doctors">Meet our doctors</Link>
      </section>
      {loading && <p className="message">Loading appointments...</p>}
      {error && <p className="message error-message">{error}</p>}
      {!loading && !error && appointments.length === 0 && <p className="message">No appointments yet.</p>}
      <div className="appointment-list">
        {appointments.map((appointment) => <AppointmentCard key={appointment.id} {...appointment} />)}
      </div>
    </div>
  );
}
