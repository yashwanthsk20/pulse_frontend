import { Activity } from 'lucide-react';
import { CountUp } from './Motion.jsx';
export default function StatCard({ label, value }) {
  return (
    <div className="card stat">
      <Activity size={20} className="stat-icon" />
      <b><CountUp value={value} /></b>
      <span>{label}</span>
    </div>
  );
}

export function BarChart({ title, data }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="card">
      <h3>{title}</h3>
      {!data.length && <p className="empty">No data for this period.</p>}
      {data.map((d) => (
        <div className="bar" key={d.label}>
          <span>{d.label}</span>
          <div><i style={{ width: `${(d.value / max) * 100}%` }} /></div>
          <b>{d.value}</b>
        </div>
      ))}
    </div>
  );
}
