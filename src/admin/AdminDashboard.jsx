import { useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard, { BarChart } from '../components/StatCard.jsx';
import DataTable, { Badge } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../services/api.js';

function Recent({ title, url, to, columns, keep = () => true }) {
  const list = useFetch(url);
  return (
    <div>
      <div className="page-head"><h3>{title}</h3><Link to={to}>View all</Link></div>
      <Loader {...list}><DataTable rows={list.data.filter(keep).slice(0, 5)} columns={columns} /></Loader>
    </div>
  );
}
const status = { label: 'Status', value: (x) => x.status, render: (x) => <Badge>{x.status}</Badge> };
const name = { label: 'Patient', value: (x) => x.name };

export default function AdminDashboard() {
  const { user } = useAuth();
  const desk = ['SUPER_ADMIN', 'RECEPTIONIST'].includes(user.role);
  const [range, setRange] = useState({ from: '', to: '' });
  const query = `?from=${range.from}&to=${range.to}`;
  const stats = useFetch(`/dashboard/stats${query}`, {});
  const charts = useFetch(`/dashboard/charts${query}`, {});

  return (
    <>
      <div className="page-head">
        <h2>Dashboard</h2>
        <div className="actions">
          <label>From <input type="date" value={range.from} onChange={(e) => setRange({ ...range, from: e.target.value })} /></label>
          <label>To <input type="date" value={range.to} onChange={(e) => setRange({ ...range, to: e.target.value })} /></label>
        </div>
      </div>
      <Loader {...stats}><div className="stats">{Object.entries(stats.data).map(([label, value]) => <StatCard key={label} label={label} value={value} />)}</div></Loader>
      <Loader {...charts}><div className="charts">{Object.entries(charts.data).map(([title, data]) => <BarChart key={title} title={title} data={data} />)}</div></Loader>
      {desk && (
        <>
          <Recent title="Recent appointments" url="/appointments" to="/admin/appointments" columns={[{ label: 'Ref', value: (x) => x.reference }, name, { label: 'Date', value: (x) => x.date }, status]} />
          <Recent title="New enquiries" url="/enquiries" to="/admin/enquiries" keep={(x) => x.status === 'New'} columns={[{ label: 'Type', value: (x) => x.type }, name, status]} />
          <Recent title="Emergency requests" url="/emergencies" to="/admin/emergencies" columns={[{ label: 'Ref', value: (x) => x.reference }, name, { label: 'Concern', value: (x) => x.concern }, status]} />
          <Recent title="Pending follow-ups" url="/followups" to="/admin/followups" keep={(x) => !['Completed', 'Cancelled'].includes(x.status)} columns={[name, { label: 'Reason', value: (x) => x.reason }, { label: 'Due', value: (x) => x.nextDate }, status]} />
        </>
      )}
      <Recent title="Recent referrals" url="/referrals" to="/admin/referrals" columns={[{ label: 'Referrer', value: (x) => x.referrer?.name }, { label: 'New patient', value: (x) => x.referred?.name }, status]} />
    </>
  );
}
