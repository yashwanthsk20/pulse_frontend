import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { HeartPulse, ShieldCheck, Users, Sprout, Quote } from 'lucide-react';
import { Heartbeat } from '../components/Motion.jsx';
import PageHero from '../components/PageHero.jsx';

const VALUES = [
  { icon: HeartPulse, theme: 'rose', title: 'Our Mission', text: 'Our mission is to make healthcare more accessible, reliable, and patient-focused by putting your health and well-being first.' },
  { icon: ShieldCheck, theme: 'royal', title: 'Our Commitment', text: 'We are committed to promoting healthier lives through quality healthcare solutions, compassionate care, and a patient-first approach.' },
  { icon: Users, theme: 'violet', title: 'Our Belief', text: 'We believe every individual deserves attention, respect, and care they can trust.' },
  { icon: Sprout, theme: 'emerald', title: 'With You', text: 'Whether you are looking for healthcare guidance, wellness support, or dependable healthcare services, Pulse Health Care is dedicated to supporting you at every step of your health journey.' },
];

export default function About() {
  const settings = useOutletContext();
  const [open, setOpen] = useState(0);
  const value = VALUES[open];
  const Icon = value.icon;
  return (
    <>
      <PageHero theme="royal" icon="HeartPulse" title="Pulse Health Care" text="Your Health. Our Priority. Your Well-being, Our Commitment." />
      <section className="intro">
        <p>At <b>Pulse Health Care</b>, we believe that good health is the foundation of a happy life.</p>
      </section>

      <section>
        <h2>What we stand for</h2>
        <p>Tap a card to read more.</p>
        <div className="value-tabs">
          {VALUES.map((v, i) => (
            <button key={v.title} className={`value-tab theme-${v.theme} ${i === open ? 'on' : ''}`} onClick={() => setOpen(i)}>
              <v.icon size={28} />
              {v.title}
            </button>
          ))}
        </div>
        <div className={`value-panel theme-${value.theme}`} key={open}>
          <Icon size={54} />
          <div>
            <h3>{value.title}</h3>
            <p>{value.text}</p>
          </div>
        </div>
      </section>

      <section className="owner card">
        <div className="owner-photo">
          {settings.ownerPhoto
            ? <img src={settings.ownerPhoto} alt={settings.ownerName} />
            : <span>{settings.ownerName?.replace('Dr. ', '')[0]}<small>Photo coming soon</small></span>}
        </div>
        <div>
          <Quote size={34} className="owner-quote" />
          <p className="owner-message">{settings.ownerMessage}</p>
          <h3>{settings.ownerName}</h3>
          <p>{settings.ownerTitle}</p>
          <Link className="btn btn-green" to="/appointments">Book with our doctors</Link>
        </div>
      </section>

      <section className="promise theme-emerald">
        <h2>Our Promise</h2>
        <p>Caring for people, improving lives, and building a healthier tomorrow.</p>
        <Heartbeat />
        <h3>Pulse Health Care – Every Heartbeat Matters.</h3>
        <Link className="btn btn-gold" to="/contact">Talk to us</Link>
      </section>
    </>
  );
}
