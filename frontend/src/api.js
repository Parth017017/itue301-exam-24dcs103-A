const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

export async function getDoctors() {
  const response = await fetch(`${API_BASE_URL}/doctors`);
  if (!response.ok) throw new Error('Unable to load doctors right now.');
  return response.json();
}

export async function getAppointments() {
  const response = await fetch(`${API_BASE_URL}/appointments`);
  if (!response.ok) throw new Error('Unable to load appointments right now.');
  return response.json();
}

export async function createAppointment(appointment) {
  const response = await fetch(`${API_BASE_URL}/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(appointment)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Unable to create appointment.');
  return data;
}
