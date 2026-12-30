import PageHero from '../components/PageHero.jsx';
import { useFetch } from '../services/api.js';
import { OfferCard } from '../components/Cards.jsx';
import Loader from '../components/Loader.jsx';

export default function Offers() {
  const offers = useFetch('/offers');
  return (
    <section>
      <PageHero theme="sunset" icon="Percent" title="Offers and Discounts" text="Save on the care you need" />
      <Loader {...offers}>
        {offers.data.length ? <div className="grid">{offers.data.map((o) => <OfferCard key={o._id} offer={o} />)}</div> : <p className="empty">No active offers right now.</p>}
      </Loader>
    </section>
  );
}
