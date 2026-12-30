import { useState } from 'react';
import { Plus } from 'lucide-react';
import DataTable, { Badge } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Form from '../components/Form.jsx';
import { useAction } from '../components/Toast.jsx';
import { useFetch } from '../services/api.js';

const ROLES = ['SUPER_ADMIN', 'RECEPTIONIST', 'DOCTOR', 'LAB_STAFF', 'PHARMACY_STAFF', 'DAYCARE_STAFF', 'MARKETING_STAFF', 'ACCOUNTS_STAFF'];

export default function StaffManagement() {
  const list = useFetch('/staff');
  const doctors = useFetch('/doctors');
  const run = useAction(list.reload);
  const [adding, setAdding] = useState(false);
  return (
    <>
      <div className="page-head"><h2>Staff and Roles</h2><button className="btn btn-green" onClick={() => setAdding(true)}><Plus size={16} /> Add staff</button></div>
      <Loader {...list}>
        <DataTable rows={list.data} columns={[
          { label: 'Name', value: (u) => u.name },
          { label: 'Email', value: (u) => u.email },
          { label: 'Role', value: (u) => u.role.replaceAll('_', ' ') },
          { label: 'Status', value: (u) => (u.active ? 'Active' : 'Disabled'), render: (u) => <Badge>{u.active ? 'Active' : 'Disabled'}</Badge> },
          { label: 'Action', render: (u) => <button className="btn btn-sm btn-light" onClick={() => window.confirm('Change access for this user?') && run('patch', `/staff/${u._id}`, { active: !u.active })}>{u.active ? 'Disable' : 'Enable'}</button> },
        ]} />
      </Loader>
      {adding && (
        <Modal title="Add staff" onClose={() => setAdding(false)}>
          <Form submit="Create" onSubmit={async (v) => { const ok = await run('post', '/staff', v); if (ok) setAdding(false); return ok; }} fields={[
            { name: 'name', label: 'Name', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'password', label: 'Password (8+)', type: 'password', minLength: 8, required: true },
            { name: 'role', label: 'Role', type: 'select', options: ROLES, required: true },
            { name: 'doctor', label: 'Doctor profile (for Doctor role)', type: 'select', options: doctors.data.map((d) => ({ value: d._id, label: d.name })), wide: true },
          ]} />
        </Modal>
      )}
    </>
  );
}
