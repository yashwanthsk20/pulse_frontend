import { useNavigate, useSearchParams } from 'react-router-dom';
import AuthArt from '../components/AuthArt.jsx';
import Form, { mobileProps } from '../components/Form.jsx';
import { useToast } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { errorText } from '../services/api.js';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [params] = useSearchParams();
  const fields = [
    { name: 'name', label: 'Full name', required: true },
    { name: 'mobile', label: 'Mobile', ...mobileProps },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'password', label: 'Password (6+ characters)', type: 'password', minLength: 6, required: true },
    { name: 'age', label: 'Age', type: 'number', min: 0, max: 120 },
    { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'] },
    { name: 'referralCode', label: 'Referral code (optional)', wide: true },
  ];
  const submit = async (values) => {
    try { const user = await register(values); toast(`Welcome! Your patient ID is ${user.patient.patientId}`); navigate('/patient'); return true; }
    catch (e) { toast(errorText(e), true); return false; }
  };
  return (
    <div className="auth">
      <AuthArt title="Join Pulse Health Care" text="Get your patient ID, referral code and Pulse Rewards card." />
      <div className="card auth-card">
        <h2>Patient Registration</h2>
        <Form fields={fields} initial={{ referralCode: params.get('ref') || '' }} submit="Create Account" onSubmit={submit} />
      </div>
    </div>
  );
}
