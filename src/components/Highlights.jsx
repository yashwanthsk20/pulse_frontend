import { Link } from 'react-router-dom';
import { HeartPulse, Building2, Stethoscope, Tent } from 'lucide-react';
import { CountUp } from './Motion.jsx';

export default function Highlights({ counts }) {
  const items = [
    ['/specialities', HeartPulse, counts.specialities, 'Specialities', 'violet'],
    ['/services', Building2, counts.services, 'Hospital services', 'ocean'],
    ['/doctors', Stethoscope, counts.doctors, 'Doctors', 'emerald'],
    ['/camps', Tent, counts.camps, 'Upcoming camps', 'sunset'],
  ];
  return (
    <div className="highlights">
      {items.map(([to, Icon, value, label, theme]) => (
        <Link key={to} to={to} className={`highlight theme-${theme}`}>
          <Icon size={30} />
          <b><CountUp value={value} /></b>
          <span>{label}</span>
        </Link>
      ))}
    </div>
  );
}
