import PageHero from '../components/PageHero.jsx';
import { useState } from 'react';
import { useFetch } from '../services/api.js';
import { CampCard, campStatus } from '../components/Cards.jsx';
import { CampModal } from '../components/PublicForms.jsx';
import Loader from '../components/Loader.jsx';

export default function HealthCamps() {
  const camps = useFetch('/camps');
  const [camp, setCamp] = useState(null);
  return (
    <Loader {...camps}>
      <PageHero theme="emerald" icon="Tent" title="Free Health Camps" text="Check early, stay healthy" />
      {['Upcoming', 'Ongoing', 'Completed'].map((status) => {
        const list = camps.data.filter((c) => campStatus(c) === status);
        return (
          <section key={status}>
            <h2>{status} camps</h2>
            {list.length ? <div className="grid">{list.map((c) => <CampCard key={c._id} camp={c} onRegister={setCamp} />)}</div> : <p className="empty">None at the moment.</p>}
          </section>
        );
      })}
      {camp && <CampModal camp={camp} onClose={() => setCamp(null)} />}
    </Loader>
  );
}
