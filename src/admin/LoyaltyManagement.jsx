import { useState } from 'react';
import DataTable, { Badge, StatusSelect } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import Modal from '../components/Modal.jsx';
import Form from '../components/Form.jsx';
import { useAction } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../services/api.js';

function History({ patient, owner, run }) {
  const history = useFetch(`/loyalty/${patient._id}/transactions`);
  const reverse = async (t) => { if (window.confirm('Reverse this credit?') && await run('post', `/loyalty/reverse/${t._id}`)) history.reload(); };
  return (
    <DataTable rows={history.data} columns={[
      { label: 'Date', value: (t) => t.createdAt.slice(0, 10) },
      { label: 'Details', value: (t) => t.note },
      { label: 'Points', value: (t) => t.points },
      { label: 'Action', render: (t) => owner && ['Earn', 'Bonus', 'Referral'].includes(t.type) && <button className="btn btn-sm btn-light" onClick={() => reverse(t)}>Reverse</button> },
    ]} />
  );
}

export default function LoyaltyManagement() {
  const { user } = useAuth();
  const owner = user.role === 'SUPER_ADMIN';
  const patients = useFetch('/patients');
  const eligible = useFetch('/loyalty-eligible');
  const payments = useFetch('/payments');
  const [modal, setModal] = useState(null);
  const run = useAction(() => Promise.all([patients.reload(), eligible.reload(), payments.reload()]));
  const submit = async (url, body) => { const ok = await run('post', url, body); if (ok) setModal(null); return ok; };
  const patientOptions = patients.data.map((p) => ({ value: p._id, label: `${p.patientId} - ${p.name}` }));

  return (
    <>
      <div className="page-head">
        <h2>Loyalty and Payments</h2>
        <button className="btn btn-green" onClick={() => setModal({ kind: 'payment' })}>Record payment</button>
      </div>

      <h3>Completed services waiting for verification</h3>
      <Loader {...eligible}>
        <DataTable rows={eligible.data} empty="Nothing to verify." columns={[
          { label: 'Reference', value: (x) => x.reference },
          { label: 'Patient', value: (x) => x.name },
          { label: 'Service', value: (x) => x.service },
          { label: 'Action', render: (x) => <button className="btn btn-sm btn-green" onClick={() => run('post', '/loyalty/award', { [x.kind]: x._id })}>Verify and award</button> },
        ]} />
      </Loader>

      <h3>Patient balances</h3>
      <Loader {...patients}>
        <DataTable rows={patients.data} columns={[
          { label: 'Patient', value: (p) => `${p.patientId} ${p.name}` },
          { label: 'Available', value: (p) => p.loyalty?.available || 0 },
          { label: 'Earned', value: (p) => p.loyalty?.earned || 0 },
          { label: 'Redeemed', value: (p) => p.loyalty?.redeemed || 0 },
          { label: 'Actions', render: (p) => (
            <div className="actions">
              <button className="btn btn-sm" onClick={() => setModal({ kind: 'redeem', patient: p })}>Redeem</button>
              {owner && <button className="btn btn-sm btn-teal" onClick={() => setModal({ kind: 'bonus', patient: p })}>Bonus</button>}
              <button className="btn btn-sm btn-light" onClick={() => setModal({ kind: 'history', patient: p })}>History</button>
            </div>
          ) },
        ]} />
      </Loader>

      <h3>Payment verification</h3>
      <DataTable rows={payments.data} columns={[
        { label: 'Patient', value: (p) => p.patient?.name },
        { label: 'Service', value: (p) => p.service },
        { label: 'Amount', value: (p) => `₹${p.amount}` },
        { label: 'Reference', value: (p) => p.reference },
        { label: 'Status', value: (p) => p.status, render: (p) => (p.status === 'Pending'
          ? <StatusSelect value={p.status} options={['Pending', 'Verified', 'Rejected']} onChange={(status) => run('patch', `/payments/${p._id}`, { status })} />
          : <Badge>{p.status}</Badge>) },
      ]} />

      {modal?.kind === 'payment' && (
        <Modal title="Record payment" onClose={() => setModal(null)}>
          <Form submit="Save" onSubmit={(v) => submit('/payments', v)} fields={[
            { name: 'patient', label: 'Patient', type: 'select', options: patientOptions, required: true },
            { name: 'service', label: 'Service', required: true },
            { name: 'amount', label: 'Amount (₹)', type: 'number', min: 0, required: true },
            { name: 'reference', label: 'Receipt / UPI reference' },
          ]} />
        </Modal>
      )}
      {modal?.kind === 'redeem' && (
        <Modal title={`Redeem points: ${modal.patient.name}`} onClose={() => setModal(null)}>
          <Form submit="Redeem" onSubmit={(v) => submit('/loyalty/redeem', { ...v, patientId: modal.patient._id })} fields={[{ name: 'points', label: 'Points', type: 'number', min: 1, required: true }, { name: 'note', label: 'Note' }]} />
        </Modal>
      )}
      {modal?.kind === 'bonus' && (
        <Modal title={`Bonus points: ${modal.patient.name}`} onClose={() => setModal(null)}>
          <Form submit="Award" onSubmit={(v) => submit('/loyalty/award', { ...v, patientId: modal.patient._id })} fields={[{ name: 'points', label: 'Points', type: 'number', min: 1, required: true }, { name: 'note', label: 'Reason', required: true }]} />
        </Modal>
      )}
      {modal?.kind === 'history' && (
        <Modal title={`History: ${modal.patient.name}`} onClose={() => setModal(null)}><History patient={modal.patient} owner={owner} run={run} /></Modal>
      )}
    </>
  );
}
