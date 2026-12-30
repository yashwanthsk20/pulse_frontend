import { useState } from 'react';
import DataTable, { StatusSelect } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Form from '../components/Form.jsx';
import { useAction } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch, today } from '../services/api.js';
import { followUpFrom } from './FollowUpManagement.jsx';

const STATUS = ['Pending', 'Confirmed', 'Rescheduled', 'Cancelled', 'Patient Arrived', 'Completed', 'No Show'];

export default function AppointmentManagement() {
  const { user } = useAuth();
  const desk = user.role !== 'DOCTOR';
  const list = useFetch('/appointments');
  const doctors = useFetch('/doctors');
  const run = useAction(list.reload);
  const [modal, setModal] = useState(null);
  const update = (a, body) => run('put', `/appointments/${a._id}`, body);
  const setStatus = (a, value) => (value !== 'Cancelled' || window.confirm('Cancel this appointment?')) && update(a, { status: value });

  return (
    <>
      <h2>Appointments</h2>
      <Loader {...list}>
        <DataTable
          rows={list.data}
          filter={{ label: 'Status', options: STATUS, value: (a) => a.status }}
          dateFilter={(a) => a.date}
          columns={[
            { label: 'Ref', value: (a) => a.reference },
            { label: 'Patient', value: (a) => `${a.name} ${a.mobile}`, render: (a) => <>{a.name}<br /><small>{a.mobile}</small></> },
            { label: 'Doctor', value: (a) => a.doctor?.name, render: (a) => (desk ? (
              <select value={a.doctor?._id} onChange={(e) => update(a, { doctor: e.target.value })}>
                {doctors.data.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
              </select>
            ) : a.doctor?.name) },
            { label: 'Date and time', value: (a) => `${a.date} ${a.time}` },
            { label: 'Reason', value: (a) => a.reason },
            { label: 'Status', value: (a) => a.status, render: (a) => <StatusSelect value={a.status} options={STATUS} onChange={(v) => setStatus(a, v)} /> },
            { label: 'Actions', render: (a) => (
              <div className="actions">
                {desk && <button className="btn btn-sm" onClick={() => setModal({ kind: 'move', a })}>Reschedule</button>}
                {!desk && <button className="btn btn-sm" onClick={() => setModal({ kind: 'notes', a })}>Notes</button>}
                <button className="btn btn-sm btn-light" onClick={() => setModal({ kind: 'history', a })}>History</button>
                <button className="btn btn-sm btn-teal" onClick={() => run('post', '/followups', followUpFrom(a, 'OP Appointment', 'Post-consultation review'), 'Follow-up created')}>Follow-up</button>
              </div>
            ) },
          ]}
        />
      </Loader>
      {modal?.kind === 'move' && (
        <Modal title={`Reschedule ${modal.a.reference}`} onClose={() => setModal(null)}>
          <Form
            fields={[{ name: 'date', label: 'New date', type: 'date', min: today(), required: true }, { name: 'time', label: 'New time', type: 'select', required: true, options: doctors.data.find((d) => d._id === modal.a.doctor?._id)?.slots || [] }]}
            initial={{ date: modal.a.date, time: modal.a.time }} submit="Reschedule"
            onSubmit={async (v) => { const ok = await update(modal.a, v); if (ok) setModal(null); return ok; }}
          />
        </Modal>
      )}
      {modal?.kind === 'notes' && (
        <Modal title="Doctor notes" onClose={() => setModal(null)}>
          <Form fields={[{ name: 'doctorNotes', label: 'Notes', type: 'textarea' }]} initial={modal.a} submit="Save" onSubmit={async (v) => { const ok = await update(modal.a, v); if (ok) setModal(null); return ok; }} />
        </Modal>
      )}
      {modal?.kind === 'history' && (
        <Modal title={`History ${modal.a.reference}`} onClose={() => setModal(null)}>
          <ul className="timeline">{modal.a.history.map((h, i) => <li key={i}><b>{h.action}</b><br /><small>{h.by} · {new Date(h.at).toLocaleString('en-IN')}</small></li>)}</ul>
        </Modal>
      )}
    </>
  );
}
