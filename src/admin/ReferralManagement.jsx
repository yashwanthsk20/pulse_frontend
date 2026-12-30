import DataTable, { Badge } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import { useAction } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../services/api.js';

export default function ReferralManagement() {
  const { user } = useAuth();
  const list = useFetch('/referrals');
  const run = useAction(list.reload);
  return (
    <>
      <h2>Referrals</h2>
      <p className="alert">A referral can be approved after the new patient's appointment or enquiry is marked Completed.</p>
      <Loader {...list}>
        <DataTable
          rows={list.data}
          filter={{ label: 'Status', options: ['Registered', 'Pending Verification', 'Eligible', 'Reward Credited', 'Rejected'], value: (r) => r.status }}
          columns={[
            { label: 'Referrer', value: (r) => `${r.referrer?.name} ${r.referrer?.patientId}` },
            { label: 'New patient', value: (r) => `${r.referred?.name} ${r.referred?.patientId}` },
            { label: 'Code', value: (r) => r.code },
            { label: 'Date', value: (r) => r.createdAt.slice(0, 10) },
            { label: 'Status', value: (r) => r.status, render: (r) => <Badge>{r.status}</Badge> },
            { label: 'Actions', render: (r) => user.role === 'SUPER_ADMIN' && !['Reward Credited', 'Rejected'].includes(r.status) && (
              <div className="actions">
                <button className="btn btn-sm btn-green" disabled={r.status === 'Registered'} onClick={() => run('patch', `/referrals/${r._id}/approve`)}>Approve</button>
                <button className="btn btn-sm btn-light" onClick={() => window.confirm('Reject this referral?') && run('patch', `/referrals/${r._id}/reject`)}>Reject</button>
              </div>
            ) },
          ]}
        />
      </Loader>
    </>
  );
}
