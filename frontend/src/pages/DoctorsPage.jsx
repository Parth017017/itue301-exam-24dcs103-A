import { useEffect, useState } from 'react';
import { getDoctors } from '../api.js';

export default function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDoctors()
      .then(setData)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <div className="section-heading page-heading">
        <div><p className="eyebrow">Our specialists</p><h1>Find the right doctor.</h1></div>
        <p className="heading-note">Experienced clinicians, available when you need them.</p>
      </div>
      {loading && <p className="message">Loading doctors...</p>}
      {error && <p className="message error-message">{error}</p>}
      {!loading && !error && <div className="doctor-grid">{data.map((doctor) => (
        <article className="doctor-card" key={doctor.id}>
          <div className="doctor-avatar">{doctor.name.replace('Dr. ', '').split(' ').map((name) => name[0]).join('')}</div>
          <p className="eyebrow">{doctor.specialisation}</p>
          <h2>{doctor.name}</h2>
          <p className={doctor.available ? 'availability available' : 'availability'}>{doctor.available ? 'Available for appointments' : 'Currently unavailable'}</p>
          <p className="muted">{doctor.email}</p>
        </article>
      ))}</div>}
    </section>
  );
}
