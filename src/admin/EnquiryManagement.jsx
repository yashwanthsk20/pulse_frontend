import { useState } from 'react';
import DataTable, { StatusSelect } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Form from '../components/Form.jsx';
import { useAction, useToast } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api, errorText, useFetch } from '../services/api.js';
import { followUpFrom } from './FollowUpManagement.jsx';

const STATUS = ['New', 'In Progress', 'Contacted', 'Confirmed', 'Completed', 'Closed'];

export default function EnquiryManagement() {
  const { user } = useAuth();
  const desk = ['SUPER_ADMIN', 'RECEPTIONIST'].includes(user.role);
  const list = useFetch('/enquiries');
  const doctors = useFetch('/doctors');
  const run = useAction(list.reload);
  const toast = useToast();
  const [notes, setNotes] = useState(null);
  const [file, setFile] = useState('');
  const update = (e, body) => run('patch', `/enquiries/${e._id}`, body);
  const view = (e) => api.get(`/enquiries/${e._id}/prescription`).then((r) => setFile(r.data.file)).catch((x) => toast(errorText(x), true));

  return (
    <>
      <h2>Enquiries</h2>
      <Loader {...list}>
        <DataTable
          rows={list.data}
          filter={{ label: 'Status', options: STATUS, value: (e) => e.status }}
          columns={[
            { label: 'Ref', value: (e) => e.reference },
            { label: 'Type', value: (e) => e.type },
            { label: 'Patient', value: (e) => `${e.name} ${e.mobile}`, render: (e) => <>{e.name}<br /><a href={`tel:${e.mobile}`}>{e.mobile}</a></> },
            { label: 'Request', value: (e) => `${e.subject || ''} ${e.message}`, render: (e) => <><b>{e.subject}</b><br />{e.message}{e.notes && <><br /><small>Note: {e.notes}</small></>}</> },
            ...(desk ? [{ label: 'Doctor', value: (e) => e.doctor?.name || '', render: (e) => (
              <select value={e.doctor?._id || ''} onChange={(x) => update(e, { doctor: x.target.value || null })}>
                <option value="">Assign</option>{doctors.data.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
              </select>
            ) }] : []),
            { label: 'Status', value: (e) => e.status, render: (e) => <StatusSelect value={e.status} options={STATUS} onChange={(v) => update(e, { status: v })} /> },
            { label: 'Actions', render: (e) => (
              <div className="actions">
                <button className="btn btn-sm" onClick={() => setNotes(e)}>Notes</button>
                {e.hasPrescription && ['SUPER_ADMIN', 'RECEPTIONIST', 'PHARMACY_STAFF'].includes(user.role) && <button className="btn btn-sm btn-light" onClick={() => view(e)}>Prescription</button>}
                {desk && <button className="btn btn-sm btn-teal" onClick={() => run('post', '/followups', followUpFrom(e, e.type, `${e.type} enquiry follow-up`), 'Follow-up created')}>Follow-up</button>}
              </div>
            ) },
          ]}
        />
      </Loader>
      {notes && (
        <Modal title={`Internal notes ${notes.reference}`} onClose={() => setNotes(null)}>
          <Form fields={[{ name: 'notes', label: 'Notes', type: 'textarea' }]} initial={notes} submit="Save" onSubmit={async (v) => { const ok = await update(notes, v); if (ok) setNotes(null); return ok; }} />
        </Modal>
      )}
      {file && (
        <Modal title="Prescription" onClose={() => setFile('')}>
          {file.startsWith('data:image') ? <img className="rounded" src={file} alt="Prescription" /> : <a className="btn" href={file} download="prescription.pdf">Download PDF</a>}
        </Modal>
      )}
    </>
  );
}
