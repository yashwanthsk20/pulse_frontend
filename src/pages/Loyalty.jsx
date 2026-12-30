import PageHero from '../components/PageHero.jsx';
import { Link } from 'react-router-dom';

export default function Loyalty() {
  return (
    <section>
      <PageHero theme="violet" icon="Gift" title="Pulse Rewards" text="Care that rewards you" />
      <div className="split">
        <div className="loyalty-card">
          <span>PULSE REWARDS · SAMPLE CARD</span>
          <b>250 points</b>
          <p>Patient ID: PHC1001<br />Membership: Silver</p>
        </div>
        <div className="card">
          <h3>How it works</h3>
          <ol>
            <li>Register and get your patient ID and referral code.</li>
            <li>Complete an eligible consultation or service.</li>
            <li>Our team verifies it and credits points.</li>
            <li>Redeem points at the hospital counter.</li>
          </ol>
          <Link className="btn btn-green" to="/register">Join Pulse Rewards</Link>
        </div>
      </div>
    </section>
  );
}
