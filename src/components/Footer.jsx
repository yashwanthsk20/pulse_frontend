import { Link } from 'react-router-dom';

export default function Footer({ settings }) {
  return (
    <footer className="footer">
      <div>
        <h3>PULSE HEALTH CARE</h3>
        <p>{settings.address || 'Shivamogga, Karnataka, India'}</p>
        <p>{settings.hospitalPhone ? `Phone: ${settings.hospitalPhone}` : ''}</p>
      </div>
      <div>
        <h4>Quick links</h4>
        <Link to="/appointments">Book Appointment</Link>
        <Link to="/contact">Request Callback</Link>
        <Link to="/camps">Health Camps</Link>
        <Link to="/emergency">Emergency Assistance</Link>
      </div>
      <div>
        <h4>Note</h4>
        <p>Demonstration website with fictional data. It does not give medical advice. In an emergency call 112.</p>
      </div>
    </footer>
  );
}
