import { BarChart } from '../components/StatCard.jsx';
import DataTable, { Badge } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../services/api.js';

export default function Reports() {
  const { user } = useAuth();
  const charts = useFetch('/dashboard/charts', {});
  const stats = useFetch('/dashboard/stats', {});
  const log = useFetch(['SUPER_ADMIN', 'RECEPTIONIST'].includes(user.role) ? '/notifications' : null);
  const audit = useFetch(user.role === 'SUPER_ADMIN' ? '/audit-logs' : null);

  const download = () => {
    const rows = [['Measure', 'Value'], ...Object.entries(stats.data)];
    const url = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' }));
    Object.assign(document.createElement('a'), { href: url, download: 'pulse-summary.csv' }).click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="page-head"><h2>Reports and Analytics</h2><button className="btn" onClick={download}>Download summary (CSV)</button></div>
      <Loader {...charts}><div className="charts">{Object.entries(charts.data).map(([title, data]) => <BarChart key={title} title={title} data={data} />)}</div></Loader>
      {!!log.data.length && (
        <>
          <h3>Email notification log</h3>
          <DataTable rows={log.data} columns={[
            { label: 'Time', value: (n) => new Date(n.createdAt).toLocaleString('en-IN') },
            { label: 'Event', value: (n) => n.event },
            { label: 'Subject', value: (n) => n.subject },
            { label: 'To', value: (n) => n.to },
            { label: 'Status', value: (n) => n.status, render: (n) => <Badge>{n.status}</Badge> },
          ]} />
        </>
      )}
      {!!audit.data.length && (
        <>
          <h3>Audit log</h3>
          <DataTable rows={audit.data} columns={[
            { label: 'Time', value: (a) => new Date(a.createdAt).toLocaleString('en-IN') },
            { label: 'User', value: (a) => a.user },
            { label: 'Action', value: (a) => a.action },
            { label: 'Record', value: (a) => a.target },
          ]} />
        </>
      )}
    </>
  );
}
