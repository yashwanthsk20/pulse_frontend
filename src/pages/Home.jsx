import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ShieldCheck, PhoneCall, Building2, Gift, UserPlus, CalendarDays } from 'lucide-react';
import { useFetch } from '../services/api.js';
import { SpecialityCard, DoctorCard, OfferCard, CampCard, campStatus } from '../components/Cards.jsx';
import { CampModal } from '../components/PublicForms.jsx';
import Loader from '../components/Loader.jsx';
import HeroBanner from '../components/HeroBanner.jsx';
import Highlights from '../components/Highlights.jsx';
import AdBanner from '../components/AdBanner.jsx';

const WHY = [[ShieldCheck, 'Personal attention', 'Care planned around you.'], [PhoneCall, 'Regular follow-up', 'Our staff stay in touch after your visit.'],
  [Building2, 'Under one roof', 'Consultation, lab, pharmacy and day care.'], [Gift, 'Pulse Rewards', 'Points on completed, verified services.']];

export default function Home() {
  const settings = useOutletContext();
  const specialities = useFetch('/specialities');
  const services = useFetch('/services');
  const doctors = useFetch('/doctors');
  const offers = useFetch('/offers');
  const camps = useFetch('/camps');
  const [camp, setCamp] = useState(null);

  return (
    <>
      <HeroBanner specialities={specialities.data} />
      <Highlights counts={{ specialities: specialities.data.length, services: services.data.filter((x) => x.isModule).length, doctors: doctors.data.length, camps: camps.data.filter((c) => campStatus(c) !== 'Completed').length }} />
      <AdBanner />

      <section>
        <h2>Get care in 3 easy steps</h2>
        <div className="steps">
          {[['/register', UserPlus, 'violet', '1. Create your account', 'Register once and get your patient ID.'],
            ['/appointments', CalendarDays, 'ocean', '2. Book a visit', 'Choose a doctor, date and time.'],
            ['/loyalty', Gift, 'emerald', '3. Visit and earn', 'Collect Pulse points after completed services.']].map(([to, Icon, theme, title, text]) => (
            <Link key={to} to={to} className={`step theme-${theme}`}>
              <i><Icon size={28} /></i>
              <b>{title}</b>
              <span>{text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="intro">
        <h2>About Pulse Health Care</h2>
        <p>At <b>Pulse Health Care</b>, we believe that good health is the foundation of a happy life. Our mission is to make healthcare more accessible, reliable and patient-focused.</p>
        <Link className="btn btn-teal" to="/about">Read our story</Link>
      </section>

      <section>
        <h2>Our Specialities</h2>
        <Loader {...specialities}><div className="grid">{specialities.data.map((s) => <SpecialityCard key={s._id} item={s} />)}</div></Loader>
      </section>

      <section>
        <h2>Our Hospital Services</h2>
        <div className="grid">
          {services.data.filter((s) => s.isModule).map((s) => (
            <Link key={s._id} to="/services" className="card card-link"><h3>{s.name}</h3><p>{s.description}</p></Link>
          ))}
        </div>
      </section>

      <section><h2>Our Doctors</h2><div className="grid">{doctors.data.map((d) => <DoctorCard key={d._id} doctor={d} />)}</div></section>

      <section>
        <h2>Why Choose Us</h2>
        <div className="grid">{WHY.map(([Icon, title, text]) => <div className="card" key={title}><span className="icon-tile"><Icon /></span><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>

      <section>
        <h2>Available Offers</h2>
        <div className="grid">{offers.data.map((o) => <OfferCard key={o._id} offer={o} />)}</div>
      </section>

      <section>
        <h2>Upcoming Free Medical Camps</h2>
        <div className="grid">{camps.data.filter((c) => campStatus(c) !== 'Completed').map((c) => <CampCard key={c._id} camp={c} onRegister={setCamp} />)}</div>
      </section>

      <section className="split">
        <div className="banner"><h2>Patient Loyalty Programme</h2><p>Earn Pulse Rewards points after each completed and verified service.</p><Link className="btn btn-light" to="/loyalty">Know more</Link></div>
        <div className="banner banner-green"><h2>Patient Referral Programme</h2><p>Share your referral code. Earn points when your friend completes a service.</p><Link className="btn btn-light" to="/register">Join now</Link></div>
      </section>

      <section>
        <h2>Patient Testimonials</h2>
        <div className="grid">
          {['The reminder call helped me keep my review date.', 'Booking an appointment took very little time.'].map((t) => (
            <div className="card" key={t}><p><i>"{t}"</i></p><small>Sample testimonial, not from a real patient</small></div>
          ))}
        </div>
      </section>

      <section><h2>Contact and Location</h2><div className="card"><p>{settings.address}</p><Link className="btn" to="/contact">Contact Us</Link></div></section>
      {camp && <CampModal camp={camp} onClose={() => setCamp(null)} />}
    </>
  );
}
