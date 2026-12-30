import DataTable from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../services/api.js';

export default function MyLoyalty({ compact }) {
  const { user } = useAuth();
  const id = user.patient._id;
  const account = useFetch(`/loyalty/${id}`, {});
  const history = useFetch(`/loyalty/${id}/transactions`);
  const a = account.data;
  return (
    <Loader {...account}>
      <div className="loyalty-card">
        <span>PULSE REWARDS</span>
        <b>{a.available} points</b>
        <p>{user.name} · {user.patient.patientId}<br />Membership: {a.tier}</p>
        <small>Earned {a.earned} · Redeemed {a.redeemed} · Minimum redemption {a.minRedeem}</small>
      </div>
      {!compact && (
        <>
          <h2>Transaction history</h2>
          <DataTable rows={history.data} columns={[
            { label: 'Date', value: (t) => t.createdAt.slice(0, 10) },
            { label: 'Type', value: (t) => t.type },
            { label: 'Details', value: (t) => t.note },
            { label: 'Points', value: (t) => t.points },
          ]} />
        </>
      )}
    </Loader>
  );
}
