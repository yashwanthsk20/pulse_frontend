import PageHero from '../components/PageHero.jsx';
import { Link, useOutletContext } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { CallbackForm } from '../components/PublicForms.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function Contact() {
  const settings = useOutletContext();
  return (
    <section>
      <PageHero theme="ocean" icon="PhoneCall" title="Contact Us" text="We are one call away" />
      <div className="split">
        <div className="card">
          <p><MapPin size={17} /> {settings.address}</p>
          <p><Phone size={17} /> {settings.hospitalPhone || 'Hospital number to be confirmed'}</p>
          <WhatsAppButton floating={false} number={settings.whatsapp} />
          <p><Link to="/emergency">Need urgent medical assistance?</Link></p>
        </div>
        <div className="card">
          <h2>Request a Doctor Callback</h2>
          <CallbackForm />
        </div>
      </div>
    </section>
  );
}
