import { Link } from 'react-router-dom';
import { Pill, Droplet, Activity, Wind, Gauge, HeartPulse, Stethoscope, ShieldPlus, CalendarDays, MapPin } from 'lucide-react';
import { today } from '../services/api.js';

export const ICONS = { Pill, Droplet, Activity, Wind, Gauge, HeartPulse, Stethoscope, ShieldPlus };

export function SpecialityCard({ item }) {
  const Icon = ICONS[item.icon] || Stethoscope;
  return (
    <Link to={`/specialities/${item._id}`} className="card card-link">
      {item.image ? <img className="card-img" src={item.image} alt="" /> : <span className="icon-tile"><Icon /></span>}
      <h3>{item.name}</h3>
      <p>{item.description}</p>
    </Link>
  );
}

export function DoctorCard({ doctor }) {
  return (
    <div className="card doctor">
      {doctor.photo ? <img src={doctor.photo} alt={doctor.name} /> : <span className="avatar">{doctor.name.replace('Dr. ', '')[0]}</span>}
      <h3>{doctor.name}</h3>
      <p><b>{doctor.specialization}</b><br />{doctor.qualifications}</p>
      <p>{doctor.type} doctor · Fee ₹{doctor.fee}</p>
      <Link className="btn" to={`/appointments?doctor=${doctor._id}`}>Book Appointment</Link>
    </div>
  );
}

export function OfferCard({ offer }) {
  return (
    <div className="card offer">
      <strong>{offer.percentage}% OFF</strong>
      <h3>{offer.title}</h3>
      <p>{offer.description}</p>
      <small>{offer.service} · valid till {offer.endDate}</small>
    </div>
  );
}

export const campStatus = (c) => (c.completed || c.date < today() ? 'Completed' : c.date === today() ? 'Ongoing' : 'Upcoming');

export function CampCard({ camp, onRegister }) {
  const status = campStatus(camp);
  return (
    <div className="card camp">
      {camp.image && <img className="card-img" src={camp.image} alt="" />}
      <span className={`badge ${status === 'Completed' ? '' : 'ok'}`}>{status}</span>
      <h3>{camp.name}</h3>
      <p><CalendarDays size={15} /> {camp.date} · {camp.timing}<br /><MapPin size={15} /> {camp.location}</p>
      <p>{camp.description}</p>
      {camp.facilities && <p><b>Facilities:</b> {camp.facilities}</p>}
      {status !== 'Completed' && <button className="btn btn-green" onClick={() => onRegister(camp)}>Register Free</button>}
    </div>
  );
}
