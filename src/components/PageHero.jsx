import { HeartPulse, Stethoscope, Percent, Tent, Activity, PhoneCall, Gift, CalendarDays, Siren } from 'lucide-react';
import { Heartbeat } from './Motion.jsx';

const ICONS = { HeartPulse, Stethoscope, Percent, Tent, Activity, PhoneCall, Gift, CalendarDays, Siren };

export default function PageHero({ title, text, theme, icon }) {
  const Icon = ICONS[icon];
  return (
    <div className={`page-hero theme-${theme}`}>
      <div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <span className="page-hero-icon"><Icon size={46} /></span>
      <Heartbeat />
    </div>
  );
}
