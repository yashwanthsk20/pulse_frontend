import PageHero from '../components/PageHero.jsx';
import { useFetch } from '../services/api.js';
import { SpecialityCard } from '../components/Cards.jsx';
import Loader from '../components/Loader.jsx';

export default function Specialities() {
  const specialities = useFetch('/specialities');
  return (
    <section>
      <PageHero theme="violet" icon="HeartPulse" title="Specialities" text="Focused care for long-term health" />
      <Loader {...specialities}><div className="grid">{specialities.data.map((s) => <SpecialityCard key={s._id} item={s} />)}</div></Loader>
    </section>
  );
}
