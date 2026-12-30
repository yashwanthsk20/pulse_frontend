import PageHero from '../components/PageHero.jsx';
import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { useFetch } from '../services/api.js';
import { EnquiryModal } from '../components/PublicForms.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import Loader from '../components/Loader.jsx';

export default function Services() {
  const settings = useOutletContext();
  const services = useFetch('/services');
  const offers = useFetch('/offers');
  const [enquiry, setEnquiry] = useState(null);

  return (
    <Loader {...services}>
      <PageHero theme="royal" icon="Activity" title="Hospital Services" text="Consultation, lab, pharmacy and day care" />
      {services.data.filter((s) => s.isModule).map((module) => {
        const items = services.data.filter((s) => !s.isModule && s.category === module.category);
        const offer = offers.data.find((o) => o.service === module.category);
        const discount = (item) => offer?.percentage ?? item.discountPct;
        return (
          <section className="card service-block" key={module._id}>
            <div className="page-head">
              <h2>{module.name}</h2>
              {offer && <span className="badge ok">{offer.percentage}% off</span>}
            </div>
            <p>{module.description}</p>
            {!!items.length && (
              <div className="grid">
                {items.map((item) => (
                  <div className="card" key={item._id}>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    {item.price != null && <p><b>₹{item.price}</b>{discount(item) > 0 && ` · ${discount(item)}% discount`}</p>}
                    <button className="btn btn-sm" onClick={() => setEnquiry({ type: module.category, extra: { service: item._id, subject: item.name } })}>Request Appointment</button>
                  </div>
                ))}
              </div>
            )}
            <div className="actions">
              {module.category === 'OP Consultation'
                ? <Link className="btn btn-green" to="/appointments">Book OP Appointment</Link>
                : <button className="btn btn-green" onClick={() => setEnquiry({ type: module.category })}>Submit Enquiry</button>}
              <Link className="btn btn-light" to="/contact">Request Callback</Link>
              <WhatsAppButton floating={false} number={settings.whatsapp} text={`Hello, I have a ${module.name} enquiry.`} />
            </div>
          </section>
        );
      })}
      {enquiry && <EnquiryModal {...enquiry} onClose={() => setEnquiry(null)} />}
    </Loader>
  );
}
