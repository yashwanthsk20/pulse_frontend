import PageHero from '../components/PageHero.jsx';
import { useOutletContext } from 'react-router-dom';
import { Phone } from 'lucide-react';
import Form, { mobileProps } from '../components/Form.jsx';
import { useSubmit } from '../components/PublicForms.jsx';

export default function Emergency() {
  const settings = useOutletContext();
  const send = useSubmit('/emergencies', 'Request recorded. This is not an emergency service; call 112 if life is at risk.');
  const fields = [
    { name: 'name', label: 'Patient name', required: true },
    { name: 'mobile', label: 'Mobile number', ...mobileProps },
    { name: 'concern', label: 'Type of concern', type: 'select', required: true, options: ['Breathing', 'BP or sugar', 'Chest discomfort', 'Other'] },
    { name: 'location', label: 'Location', required: true },
    { name: 'preferredTime', label: 'Preferred callback time', type: 'time' },
    { name: 'description', label: 'Brief description', type: 'textarea', required: true },
  ];
  return (
    <section>
      <PageHero theme="rose" icon="Siren" title="Need Medical Assistance?" text="If life is at risk, call 112 first" />
      <div className="emergency-box">
        <h2>A. Immediate Medical Emergency</h2>
        <p><b>If you are experiencing a life-threatening emergency, call 112 or the hospital's verified emergency number immediately. Do not wait for an online response.</b></p>
        <div className="actions">
          <a className="btn btn-red" href="tel:112"><Phone size={16} /> Call 112</a>
          {settings.hospitalPhone
            ? <a className="btn btn-light" href={`tel:${settings.hospitalPhone}`}>Call Hospital</a>
            : <span>Hospital emergency number: not yet configured. Call 112.</span>}
        </div>
        <p>Chest pain, severe breathing difficulty, fainting or heavy bleeding are emergencies. Call now.</p>
      </div>
      <div className="card">
        <h2>B. Urgent Doctor Callback / General Assistance</h2>
        <p>Use this only when the situation is not life-threatening. A staff member will call you.</p>
        <Form fields={fields} submit="Request Urgent Callback" onSubmit={send} reset />
      </div>
    </section>
  );
}
