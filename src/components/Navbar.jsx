import { NavLink } from 'react-router-dom';

const LINKS = [
  ['/', 'Home'], ['/about', 'About Us'], ['/specialities', 'Specialities'], ['/services', 'Hospital Services'], ['/doctors', 'Doctors'],
  ['/appointments', 'Appointments'], ['/offers', 'Offers'], ['/camps', 'Health Camps'], ['/loyalty', 'Loyalty Programme'], ['/contact', 'Contact Us'],
];

export default function Navbar({ open, onNavigate }) {
  return (
    <nav className={`navbar ${open ? 'open' : ''}`}>
      {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={onNavigate}>{label}</NavLink>)}
    </nav>
  );
}
