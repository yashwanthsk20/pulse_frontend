import { useEffect } from 'react';
import { Stethoscope, HeartPulse, ClipboardPlus, FlaskConical, Pill, BedDouble, Megaphone, Calculator, ShieldPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Heartbeat } from './Motion.jsx';

export const ROLE_LOOK = {
  SUPER_ADMIN: [ShieldPlus, 'royal', 'Opening your control room'],
  RECEPTIONIST: [ClipboardPlus, 'ocean', 'Getting today\'s patients ready'],
  DOCTOR: [Stethoscope, 'emerald', 'Preparing your consultations'],
  LAB_STAFF: [FlaskConical, 'violet', 'Loading laboratory requests'],
  PHARMACY_STAFF: [Pill, 'emerald', 'Loading medicine enquiries'],
  DAYCARE_STAFF: [BedDouble, 'ocean', 'Checking Day Care requests'],
  MARKETING_STAFF: [Megaphone, 'sunset', 'Opening offers and camps'],
  ACCOUNTS_STAFF: [Calculator, 'violet', 'Opening rewards and payments'],
  PATIENT: [HeartPulse, 'royal', 'Opening your health space'],
};

// Shown after every successful login or registration, in demo and production
export default function LoginSplash() {
  const { splash, endSplash } = useAuth();
  useEffect(() => {
    if (!splash) return undefined;
    const timer = setTimeout(endSplash, 2300);
    return () => clearTimeout(timer);
  }, [splash, endSplash]);
  if (!splash) return null;
  const [Icon, theme, text] = ROLE_LOOK[splash.role];
  return (
    <div className={`splash theme-${theme}`} onClick={endSplash} role="status">
      {[...Array(10)].map((_, i) => <span key={i} className="splash-plus" style={{ left: `${i * 10 + 4}%`, animationDelay: `${(i % 5) * 0.25}s` }}>+</span>)}
      <div className="splash-icon"><Icon size={64} /></div>
      <h2>Welcome, {splash.name}</h2>
      <p>{text}...</p>
      <Heartbeat />
      <div className="splash-bar"><i /></div>
    </div>
  );
}
