import DataTable, { Badge } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import { waLink } from '../components/WhatsAppButton.jsx';
import { useToast } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../services/api.js';

export default function MyReferrals() {
  const { user } = useAuth();
  const toast = useToast();
  const referrals = useFetch('/referrals');
  const code = user.patient.referralCode;
  const link = `${window.location.origin}/register?ref=${code}`;
  const copy = () => navigator.clipboard.writeText(link).then(() => toast('Link copied'), () => toast(link));
  return (
    <>
      <h2>My Referrals</h2>
      <div className="card">
        <p>Your referral code</p>
        <h1>{code}</h1>
        <div className="actions">
          <button className="btn" onClick={copy}>Copy invite link</button>
          <a className="btn btn-green" target="_blank" rel="noreferrer" href={waLink('', `Join Pulse Health Care with my code ${code}: ${link}`)}>Share on WhatsApp</a>
        </div>
      </div>
      <Loader {...referrals}>
        <DataTable rows={referrals.data} columns={[
          { label: 'Friend', value: (r) => r.referred?.name },
          { label: 'Joined', value: (r) => r.createdAt.slice(0, 10) },
          { label: 'Status', value: (r) => r.status, render: (r) => <Badge>{r.status}</Badge> },
        ]} />
      </Loader>
    </>
  );
}
