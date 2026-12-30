import { useState, useEffect } from 'react';
import DataTable, { Badge, StatusSelect } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Form from '../components/Form.jsx';
import { useAction } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../services/api.js';
import { followUpFrom } from './FollowUpManagement.jsx';

const STATUS = ['New', 'Acknowledged', 'Assigned', 'Contacted', 'Referred', 'Follow-up Required', 'Resolved', 'Closed'];

export default function EmergencyManagement() {
  const { user } = useAuth();
  const desk = user.role !== 'DOCTOR';
  const list = useFetch('/emergencies');
  const doctors = useFetch('/doctors');
  const run = useAction(list.reload);
  const [editing, setEditing] = useState(null);
  const { reload } = list;
  useEffect(() => { const t = setInterval(reload, 10000); return () => clearInterval(t); }, [reload]);
  const setStatus = (e, status) => run('patch', `/emergencies/${e._id}/status`, { status });

  return (
    <>
      <h2>Emergency Management</h2>
      <p className="alert alert-bad">Contact the patient at once. Do not wait for approval before acting. This screen does not replace 112 or a phone call.</p>
      <Loader {...list}>
        <DataTable
          rows={list.data}
          filter={{ label: 'Status', options: STATUS, value: (e) => e.status }}
          columns={[
            { label: 'Priority', value: (e) => e.reference, render: (e) => <><Badge>{e.priority}</Badge><br /><small>{e.reference}<br />{new Date(e.createdAt).toLocaleString('en-IN')}</small></> },
            { label: 'Patient', value: (e) => `${e.name} ${e.mobile}`, render: (e) => <>{e.name}<br /><a href={`tel:${e.mobile}`}>{e.mobile}</a></> },
            { label: 'Concern', value: (e) => `${e.concern} ${e.description}`, render: (e) => <><b>{e.concern}</b><br />{e.description}<br /><small>{e.location} {e.preferredTime}</small>{e.referredTo && <><br /><small>Referred to: {e.referredTo}</small></>}</> },
            { label: 'Doctor', value: (e) => e.doctor?.name || '', render: (e) => (desk ? (
              <select value={e.doctor?._id || ''} onChange={(x) => run('post', `/emergencies/${e._id}/assign`, { doctor: x.target.value }, 'Doctor assigned')}>
                <option value="">Assign doctor</option>{doctors.data.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
              </select>
            ) : e.doctor?.name) },
            { label: 'Status', value: (e) => e.status, render: (e) => <StatusSelect value={e.status} options={STATUS} onChange={(v) => setStatus(e, v)} /> },
            { label: 'Actions', render: (e) => (
              <div className="actions">
                {e.status === 'New' && <button className="btn btn-sm btn-red" onClick={() => setStatus(e, 'Acknowledged')}>Acknowledge</button>}
                <button className="btn btn-sm" onClick={() => setEditing(e)}>Notes / Refer</button>
                <button className="btn btn-sm btn-teal" onClick={() => run('post', '/followups', followUpFrom(e, 'Urgent', `After ${e.reference}`), 'Follow-up created')}>Follow-up</button>
              </div>
            ) },
          ]}
        />
      </Loader>
      {editing && (
        <Modal title={`${editing.reference} notes and referral`} onClose={() => setEditing(null)}>
          <Form
            fields={[{ name: 'referredTo', label: 'Refer to (facility or doctor)', wide: true }, { name: 'notes', label: 'Notes', type: 'textarea' }]}
            initial={editing} submit="Save"
            onSubmit={async (v) => { const ok = await run('patch', `/emergencies/${editing._id}/status`, { ...v, ...(v.referredTo && v.referredTo !== editing.referredTo ? { status: 'Referred' } : {}) }); if (ok) setEditing(null); return ok; }}
          />
          <ul className="timeline">{editing.history.map((h, i) => <li key={i}><b>{h.action}</b><br /><small>{h.by} · {new Date(h.at).toLocaleString('en-IN')}</small></li>)}</ul>
        </Modal>
      )}
    </>
  );
}
