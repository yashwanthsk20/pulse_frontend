import { useState } from 'react';
import { Plus } from 'lucide-react';
import DataTable from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Form, { mobileProps } from '../components/Form.jsx';
import { useAction } from '../components/Toast.jsx';
import { useFetch } from '../services/api.js';

export default function PatientManagement() {
  const list = useFetch('/patients');
  const run = useAction(list.reload);
  const [editing, setEditing] = useState(null);
  const fields = [
    { name: 'name', label: 'Name', required: true }, { name: 'mobile', label: 'Mobile', ...mobileProps }, { name: 'email', label: 'Email', type: 'email' },
    { name: 'age', label: 'Age', type: 'number', min: 0, max: 120 }, { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'] }, { name: 'address', label: 'Address', type: 'textarea' },
  ];
  return (
    <>
      <div className="page-head"><h2>Patients</h2><button className="btn btn-green" onClick={() => setEditing({})}><Plus size={16} /> Add patient</button></div>
      <Loader {...list}>
        <DataTable rows={list.data} columns={[
          { label: 'Patient ID', value: (p) => p.patientId },
          { label: 'Name', value: (p) => p.name },
          { label: 'Mobile', value: (p) => p.mobile },
          { label: 'Referral code', value: (p) => p.referralCode },
          { label: 'Points', value: (p) => p.loyalty?.available || 0 },
          { label: 'Action', render: (p) => <button className="btn btn-sm" onClick={() => setEditing(p)}>Edit</button> },
        ]} />
      </Loader>
      {editing && (
        <Modal title={editing._id ? 'Edit patient' : 'Add patient'} onClose={() => setEditing(null)}>
          <Form fields={fields} initial={editing} submit="Save" onSubmit={async (v) => {
            const ok = await run(editing._id ? 'put' : 'post', editing._id ? `/patients/${editing._id}` : '/patients', v);
            if (ok) setEditing(null);
            return ok;
          }} />
        </Modal>
      )}
    </>
  );
}
