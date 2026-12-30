import { Link, useNavigate } from 'react-router-dom';
import AuthArt from '../components/AuthArt.jsx';
import Form from '../components/Form.jsx';
import { useToast } from '../components/Toast.jsx';
import { useAuth, homeFor } from '../context/AuthContext.jsx';
import { errorText } from '../services/api.js';

const DEMO = [['Admin', 'admin', 'Admin@123'], ['Reception', 'reception', 'Reception@123'], ['Doctor', 'doctor', 'Doctor@123'], ['Patient', 'patient', 'Patient@123'],
  ['Lab', 'lab', 'Lab@123'], ['Pharmacy', 'pharmacy', 'Pharmacy@123'], ['Day Care', 'daycare', 'Daycare@123'], ['Marketing', 'marketing', 'Marketing@123'], ['Accounts', 'accounts', 'Accounts@123']];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const signIn = async (values) => {
    try { const user = await login(values); navigate(homeFor(user.role)); return true; }
    catch (e) { toast(errorText(e), true); return false; }
  };
  return (
    <div className="auth">
      <AuthArt title="Welcome back" text="Your appointments, rewards and care team in one place." />
      <div className="card auth-card">
        <h2>Login</h2>
        <Form fields={[{ name: 'email', label: 'Email', type: 'email', required: true, wide: true }, { name: 'password', label: 'Password', type: 'password', required: true, wide: true }]} submit="Login" onSubmit={signIn} />
        <p>New patient? <Link to="/register">Register here</Link></p>
      </div>
      {import.meta.env.VITE_SHOW_DEMO_LOGINS !== 'false' && (
        <div className="card demo-logins">
          <h3>Demo accounts (not for production)</h3>
          <p>Click a role to sign in.</p>
          <div className="actions">
            {DEMO.map(([label, id, password]) => <button key={id} className="btn role-btn" onClick={() => signIn({ email: `${id}@pulsehealthcare.demo`, password })}>{label}</button>)}
          </div>
        </div>
      )}
    </div>
  );
}
