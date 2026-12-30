import { useState } from 'react';
import { Link, useParams, useOutletContext } from 'react-router-dom';
import { useFetch } from '../services/api.js';
import { DoctorCard, OfferCard } from '../components/Cards.jsx';
import { EnquiryModal } from '../components/PublicForms.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import Loader from '../components/Loader.jsx';

export default function SpecialityDetails() {
  const { id } = useParams();
  const settings = useOutletContext();
  const specialities = useFetch('/specialities');
  const doctors = useFetch('/doctors');
  const offers = useFetch('/offers');
  const [enquire, setEnquire] = useState(false);
  const item = specialities.data.find((s) => s._id === id);
  const related = doctors.data.filter((d) => d.specialities.some((s) => s._id === id));
  const applicable = offers.data.filter((o) => ['OP Consultation', item?.name].includes(o.service));

  return (
    <Loader {...specialities}>
      {!item ? <p className="empty">Speciality not found.</p> : (
        <>
          <section className="detail-head">
            {item.image && <img src={item.image} alt="" />}
            <h1>{item.name}</h1>
            <p>{item.description}</p>
            <p><b>Consultation:</b> {item.consultationInfo}</p>
            <div className="actions">
              <Link className="btn btn-green" to={`/appointments?speciality=${id}`}>Book Appointment</Link>
              <Link className="btn btn-light" to="/contact">Request Callback</Link>
              <button className="btn btn-teal" onClick={() => setEnquire(true)}>Send Enquiry</button>
              <WhatsAppButton floating={false} number={settings.whatsapp} text={`Hello, I have an enquiry about ${item.name}.`} />
            </div>
          </section>
          <section><h2>Related doctors</h2>{related.length ? <div className="grid">{related.map((d) => <DoctorCard key={d._id} doctor={d} />)}</div> : <p className="empty">Please request a callback.</p>}</section>
          {!!applicable.length && <section><h2>Applicable offers</h2><div className="grid">{applicable.map((o) => <OfferCard key={o._id} offer={o} />)}</div></section>}
          {enquire && <EnquiryModal type="Speciality" extra={{ speciality: id, subject: item.name }} onClose={() => setEnquire(false)} />}
        </>
      )}
    </Loader>
  );
}
