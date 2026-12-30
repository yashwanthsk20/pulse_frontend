import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, PhoneCall, Siren, Tent, Gift, Droplet, Wind, Activity, HeartPulse, Pill, Stethoscope } from 'lucide-react';
import { Heartbeat } from './Motion.jsx';
import logo from '../assets/images/logo.png';

const SLIDES = [
  { theme: 'royal', tag: 'Every heartbeat matters', title: 'Your Health,', accent: 'Our Priority', text: 'Comprehensive healthcare support, specialised care and personalised attention for your well-being.', cta: ['Book Appointment', '/appointments', CalendarDays] },
  { theme: 'emerald', tag: 'Free medical camps', title: 'Check Early,', accent: 'Live Better', text: 'Join our free BP check-up camps and take a simple step towards a healthier tomorrow.', cta: ['See Health Camps', '/camps', Tent] },
  { theme: 'violet', tag: 'Pulse Rewards', title: 'Care That', accent: 'Rewards You', text: 'Earn points after completed services, and when the friends you invite complete theirs.', cta: ['Join Pulse Rewards', '/register', Gift] },
];
const ORBIT = [HeartPulse, Droplet, Wind, Activity, Pill, Stethoscope];

export default function HeroBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, [paused, index]);
  const slide = SLIDES[index];
  const [label, to, Icon] = slide.cta;

  return (
    <section className={`hero theme-${slide.theme}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="blob blob-a" /><div className="blob blob-b" />
      <div className="hero-copy" key={index}>
        <span className="hero-tag"><HeartPulse size={15} /> {slide.tag}</span>
        <h1>{slide.title} <em>{slide.accent}</em></h1>
        <p>{slide.text}</p>
        <div className="actions">
          <Link className="btn btn-gold" to={to}><Icon size={17} /> {label}</Link>
          <Link className="btn btn-glass" to="/contact"><PhoneCall size={17} /> Request Doctor Callback</Link>
          <Link className="btn btn-red pulse-ring" to="/emergency"><Siren size={17} /> Emergency</Link>
        </div>
      </div>
      <div className="orbit" aria-hidden="true">
        <div className="orbit-ring">
          {ORBIT.map((Item, i) => <span key={i} style={{ '--a': `${i * 60}deg` }}><i><Item size={24} /></i></span>)}
        </div>
        <img src={logo} alt="" />
      </div>
      <Heartbeat />
      <div className="dots">
        {SLIDES.map((s, i) => <button key={s.tag} aria-label={`Banner ${i + 1}`} className={i === index ? 'on' : ''} onClick={() => setIndex(i)} />)}
      </div>
    </section>
  );
}
