import { useState } from 'react';
import { Plus } from 'lucide-react';
import DataTable, { Badge } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Form, { mobileProps } from '../components/Form.jsx';
import StatCard from '../components/StatCard.jsx';
import { useAction } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch, today } from '../services/api.js';

const STATUS = ['Pending', 'Contacted', 'No Response', 'Scheduled', 'Completed', 'Cancelled'];
const inDays = (n) => new Date(new Date(`${today()}T00:00:00Z`).getTime() + n * 864e5).toISOString().slice(0, 10);

// Used by other admin pages to create a follow-up from a record
export const followUpFrom = (item, requestType, reason) => ({
  patient: item.patient?._id || item.patient, name: item.name, mobile: item.mobile,
  doctor: item.doctor?._id || item.doctor || null, requestType, reason, nextDate: inDays(3),
});

export default function FollowUpManagement() {
  const { user } = useAuth();
  const desk = user.role !== 'DOCTOR';
  const list = useFetch('/followups');
  const doctors = useFetch('/doctors');
  const staff = useFetch(desk ? '/staff-options' : null);
  const run = useAction(list.reload);
  const [editing, setEditing] = useState(null);
  const open = list.data.filter((f) => !['Completed', 'Cancelled'].includes(f.status));
  const due = (f) => {
    if (['Completed', 'Cancelled'].includes(f.status)) return 'Closed';
    if (f.nextDate < today()) return 'Overdue';
    return f.nextDate === today() ? 'Today' : 'Upcoming';
  };
  const save = async (v) => {
    const ok = await run(editing._id ? 'put' : 'post', editing._id ? `/followups/${editing._id}` : '/followups', v);
    if (ok) setEditing(null);
    return ok;
  };
  const fields = [
    { name: 'name', label: 'Patient name', required: true },
    { name: 'mobile', label: 'Mobile', ...mobileProps },
    { name: 'requestType', label: 'Request type', type: 'select', required: true, options: ['OP Appointment', 'Laboratory', 'Pharmacy', 'Day Care', 'Callback', 'Speciality', 'Consultation', 'Referral', 'Urgent'] },
    { name: 'nextDate', label: 'Next follow-up date', type: 'date', required: true },
    ...(desk ? [
      { name: 'staff', label: 'Assigned staff', type: 'select', options: staff.data.map((s) => ({ value: s._id, label: s.name })) },
      { name: 'doctor', label: 'Assigned doctor', type: 'select', options: doctors.data.map((d) => ({ value: d._id, label: d.name })) },
    ] : []),
    { name: 'status', label: 'Status', type: 'select', options: STATUS, required: true },
    { name: 'previousContact', label: 'Previous contact date', type: 'date' },
    { name: 'reason', label: 'Reason', required: true, wide: true },
    { name: 'notes', label: 'Internal notes', type: 'textarea' },
  ];

  return (
    <>
      <div className="page-head">
        <h2>Follow-up CRM</h2>
        <button className="btn btn-green" onClick={() => setEditing({ status: 'Pending', nextDate: today() })}><Plus size={16} /> New follow-up</button>
      </div>
      <div className="stats">
        <StatCard label="Today's follow-ups" value={open.filter((f) => f.nextDate === today()).length} />
        <StatCard label="Pending follow-ups" value={open.length} />
        <StatCard label="Overdue follow-ups" value={open.filter((f) => f.nextDate < today()).length} />
      </div>
      <Loader {...list}>
        <DataTable
          rows={list.data}
          filter={{ label: 'Due', options: ['Today', 'Overdue', 'Upcoming', 'Closed'], value: due }}
          columns={[
            { label: 'Patient', value: (f) => `${f.name} ${f.mobile}`, render: (f) => <>{f.name}<br /><small>{f.mobile}</small></> },
            { label: 'Type', value: (f) => f.requestType },
            { label: 'Reason', value: (f) => f.reason },
            { label: 'Assigned', value: (f) => [f.staff?.name, f.doctor?.name].filter(Boolean).join(', ') },
            { label: 'Next date', value: (f) => f.nextDate, render: (f) => <>{f.nextDate} {['Today', 'Overdue'].includes(due(f)) && <Badge>{due(f) === 'Today' ? 'Pending today' : 'Overdue'}</Badge>}</> },
            { label: 'Status', value: (f) => f.status, render: (f) => <Badge>{f.status}</Badge> },
            { label: 'Actions', render: (f) => (
              <div className="actions">
                <button className="btn btn-sm" onClick={() => setEditing(f)}>Update</button>
                <button className="btn btn-sm btn-light" onClick={() => setEditing({ ...f, history_only: true })}>History</button>
                {desk && <button className="btn btn-sm btn-teal" onClick={() => run('post', `/followups/${f._id}/remind`)}>Remind</button>}
              </div>
            ) },
          ]}
        />
      </Loader>
      {editing && (
        <Modal title={editing.history_only ? 'Follow-up history' : 'Follow-up'} onClose={() => setEditing(null)}>
          {editing.history_only
            ? <ul className="timeline">{editing.history.map((h, i) => <li key={i}><b>{h.action}</b><br /><small>{h.by} · {new Date(h.at).toLocaleString('en-IN')}</small></li>)}</ul>
            : <Form fields={fields} initial={{ ...editing, staff: editing.staff?._id, doctor: editing.doctor?._id || '' }} submit="Save" onSubmit={save} />}
        </Modal>
      )}
    </>
  );
}
