import { Stethoscope, Pill, Syringe, HeartPulse, Droplet, Cross } from 'lucide-react';
import { Heartbeat } from './Motion.jsx';

export default function AuthArt({ title, text }) {
  return (
    <div className="auth-art theme-royal">
      {[Stethoscope, Pill, Syringe, Droplet, Cross].map((Icon, i) => <Icon key={i} className={`float float-${i}`} size={34} />)}
      <span className="beat-heart"><HeartPulse size={72} /></span>
      <h2>{title}</h2>
      <p>{text}</p>
      <Heartbeat />
    </div>
  );
}
