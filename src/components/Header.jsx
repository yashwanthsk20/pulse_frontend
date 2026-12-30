import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Siren } from 'lucide-react';
import Navbar from './Navbar.jsx';
import { useAuth, homeFor } from '../context/AuthContext.jsx';
import logo from '../assets/images/logo.png';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="topline">
        <span>Shivamogga, Karnataka</span>
        <span>
          <Link to="/contact">Request Callback</Link>
          <Link to="/emergency" className="topline-urgent"><Siren size={14} /> Emergency Assistance</Link>
        </span>
      </div>
      <div className="header-row">
        <Link to="/" className="brand">
          <img src={logo} alt="" />
          <span><b>PULSE</b><small>HEALTH CARE</small></span>
        </Link>
        <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu"><Menu /></button>
        <Navbar open={open} onNavigate={() => setOpen(false)} />
        <div className="header-actions">
          <Link className="btn btn-green" to="/appointments">Book Appointment</Link>
          {user ? (
            <>
              <Link className="btn" to={homeFor(user.role)}>Dashboard</Link>
              <button className="btn btn-light" onClick={() => { logout(); navigate('/'); }}>Logout</button>
            </>
          ) : <Link className="btn btn-light" to="/login">Patient Login</Link>}
        </div>
      </div>
    </header>
  );
}
