import { useState } from 'react';
import DataTable, { StatusSelect } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Form from '../components/Form.jsx';
import { waLink } from '../components/WhatsAppButton.jsx';
import { useAction } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../services/api.js';
import { followUpFrom } from './FollowUpManagement.jsx';

const STATUS = ['New', 'Assigned', 'Callback Pending', 'Contacted', 'Consultation Scheduled', 'Follow-up Required', 'Completed', 'Closed'];

export default function ConsultationManagement() {
  const { user } = useAuth();
  const desk = user.role !== 'DOCTOR';
  const list = useFetch('/consultations');
  const doctors = useFetch('/doctors');
  const staff = useFetch(desk ? '/staff-options' : null);
  const run = useAction(list.reload);
  const [notes, setNotes] = useState(null);
  const update = (c, body) => run('put', `/consultations/${c._id}`, body);
  const assign = (c, key, options) => (
    <select value={c[key]?._id || ''} onChange={(e) => update(c, { [key]: e.target.value })}>
      <option value="">Assign</option>{options.map((o) => <option key={o._id} value={o._id}>{o.name}</option>)}
    </select>
  );

  return (
    <>
      <h2>Callback Requests</h2>
      <Loader {...list}>
        <DataTable
          rows={list.data}
          filter={{ label: 'Status', options: STATUS, value: (c) => c.status }}
          columns={[
            { label: 'Ref', value: (c) => c.reference },
            { label: 'Patient', value: (c) => `${c.name} ${c.mobile}`, render: (c) => <>{c.name}<br /><a href={`tel:${c.mobile}`}>{c.mobile}</a></> },
            { label: 'Request', value: (c) => `${c.type} ${c.reason}`, render: (c) => <><b>{c.type}</b> {c.preferredDate} {c.preferredTime}<br />{c.reason}{c.notes && <><br /><small>Note: {c.notes}</small></>}</> },
            ...(desk ? [
              { label: 'Staff', value: (c) => c.staff?.name || '', render: (c) => assign(c, 'staff', staff.data) },
              { label: 'Doctor', value: (c) => c.doctor?.name || '', render: (c) => assign(c, 'doctor', doctors.data) },
            ] : []),
            { label: 'Status', value: (c) => c.status, render: (c) => <StatusSelect value={c.status} options={STATUS} onChange={(v) => update(c, { status: v })} /> },
            { label: 'Actions', render: (c) => (
              <div className="actions">
                <button className="btn btn-sm" onClick={() => setNotes(c)}>Notes</button>
                <a className="btn btn-sm btn-green" target="_blank" rel="noreferrer" href={waLink(`91${c.mobile}`, `Hello ${c.name}, this is Pulse Health Care regarding your callback request.`)}>WhatsApp</a>
                <button className="btn btn-sm btn-teal" onClick={() => run('post', '/followups', followUpFrom(c, 'Callback', 'Callback follow-up'), 'Follow-up created')}>Follow-up</button>
              </div>
            ) },
          ]}
        />
      </Loader>
      {notes && (
        <Modal title="Notes" onClose={() => setNotes(null)}>
          <Form fields={[{ name: 'notes', label: 'Notes', type: 'textarea' }]} initial={notes} submit="Save" onSubmit={async (v) => { const ok = await update(notes, v); if (ok) setNotes(null); return ok; }} />
        </Modal>
      )}
    </>
  );
}
