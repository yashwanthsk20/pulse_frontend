import PageHero from '../components/PageHero.jsx';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Form, { mobileProps } from '../components/Form.jsx';
import { useToast } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api, errorText, useFetch, today } from '../services/api.js';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Appointments() {
  const [params] = useSearchParams();
  const { user } = useAuth();
  const toast = useToast();
  const me = user?.role === 'PATIENT' ? user.patient : {};
  const [doctor, setDoctor] = useState(params.get('doctor') || '');
  const [date, setDate] = useState(today());
  const [done, setDone] = useState(null);
  const doctors = useFetch('/doctors');
  const specialities = useFetch('/specialities');
  const slots = useFetch(doctor && date ? `/slots?doctor=${doctor}&date=${date}` : null);
  const chosen = doctors.data.find((d) => d._id === doctor);

  const submit = async (values) => {
    try {
      const { data } = await api.post('/appointments', values);
      setDone({ ...values, ...data });
      return true;
    } catch (e) { toast(errorText(e), true); slots.reload(); return false; }
  };

  if (done) {
    return (
      <div className="card success">
        <CheckCircle2 size={52} />
        <h2>Appointment request received</h2>
        <p>Reference ID: <b>{done.reference}</b></p>
        <p>{done.date} at {done.time} · Status: {done.status}. Our reception will confirm it.</p>
        <div className="actions">
          {user?.role === 'PATIENT' && <Link className="btn" to="/patient/appointments">View in my dashboard</Link>}
          <button className="btn btn-light" onClick={() => { setDone(null); slots.reload(); }}>Book another</button>
        </div>
      </div>
    );
  }

  const fields = [
    { name: 'name', label: 'Patient name', required: true },
    { name: 'age', label: 'Age', type: 'number', min: 0, max: 120, required: true },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
    { name: 'mobile', label: 'Mobile', ...mobileProps },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'doctor', label: 'Doctor', type: 'select', required: true, options: doctors.data.map((d) => ({ value: d._id, label: `${d.name} - ${d.specialization}` })) },
    { name: 'speciality', label: 'Speciality', type: 'select', options: specialities.data.map((s) => ({ value: s._id, label: s.name })) },
    { name: 'date', label: 'Date', type: 'date', min: today(), required: true },
    { name: 'time', label: slots.data.length || !doctor ? 'Time slot' : 'Time slot (none free on this date)', type: 'select', options: slots.data, required: true },
    { name: 'reason', label: 'Consultation reason', type: 'textarea', required: true },
  ];

  return (
    <section>
      <PageHero theme="emerald" icon="CalendarDays" title="Book an OP Appointment" text="Pick a doctor, date and time" />
      {chosen && <p className="alert">{chosen.name} is available on: {chosen.workingDays.map((d) => DAYS[d]).join(', ')}</p>}
      <div className="card">
        <Form
          fields={fields}
          initial={{ name: me.name, mobile: me.mobile, email: me.email, age: me.age, gender: me.gender, doctor, date, speciality: params.get('speciality') || '' }}
          submit="Book Appointment"
          onSubmit={submit}
          onChange={(name, value) => { if (name === 'doctor') setDoctor(value); if (name === 'date') setDate(value); }}
        />
      </div>
    </section>
  );
}
