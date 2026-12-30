import { Link } from 'react-router-dom';
import MyLoyalty from './MyLoyalty.jsx';
import MyAppointments from './MyAppointments.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function PatientDashboard() {
  const { user } = useAuth();
  return (
    <>
      <h2>Welcome, {user.name}</h2>
      <p>Patient ID: <b>{user.patient.patientId}</b> · Referral code: <b>{user.patient.referralCode}</b></p>
      <div className="actions">
        <Link className="btn btn-green" to="/appointments">Book Appointment</Link>
        <Link className="btn" to="/contact">Request Callback</Link>
        <Link className="btn btn-light" to="/offers">View Offers</Link>
        <Link className="btn btn-light" to="/camps">Health Camps</Link>
      </div>
      <MyLoyalty compact />
      <MyAppointments />
    </>
  );
}
