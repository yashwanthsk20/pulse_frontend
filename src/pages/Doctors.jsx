import PageHero from '../components/PageHero.jsx';
import { useFetch } from '../services/api.js';
import { DoctorCard } from '../components/Cards.jsx';
import Loader from '../components/Loader.jsx';

export default function Doctors() {
  const doctors = useFetch('/doctors');
  return (
    <section>
      <PageHero theme="ocean" icon="Stethoscope" title="Our Doctors" text="Meet the people who care for you" />
      <Loader {...doctors}><div className="grid">{doctors.data.map((d) => <DoctorCard key={d._id} doctor={d} />)}</div></Loader>
    </section>
  );
}
