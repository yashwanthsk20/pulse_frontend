import Form, { mobileProps } from '../components/Form.jsx';
import { useAction } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';

export default function MyProfile() {
  const { user, setUser } = useAuth();
  const run = useAction(() => api.get('/auth/me').then((r) => setUser(r.data)));
  const fields = [
    { name: 'name', label: 'Name', required: true },
    { name: 'mobile', label: 'Mobile', ...mobileProps },
    { name: 'age', label: 'Age', type: 'number', min: 0, max: 120 },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'] },
    { name: 'address', label: 'Address', type: 'textarea' },
  ];
  return (
    <>
      <h2>My Profile</h2>
      <div className="card">
        <p>Patient ID: <b>{user.patient.patientId}</b> · {user.email}</p>
        <Form fields={fields} initial={user.patient} submit="Save Profile" onSubmit={(v) => run('put', `/patients/${user.patient._id}`, v, 'Profile updated')} />
      </div>
    </>
  );
}
