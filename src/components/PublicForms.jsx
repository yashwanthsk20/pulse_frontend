import Form, { mobileProps } from './Form.jsx';
import Modal from './Modal.jsx';
import { useToast, useAction } from './Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api, errorText, today } from '../services/api.js';

export function useSubmit(url, message, after) {
  const toast = useToast();
  return async (values) => {
    try {
      const { data } = await api.post(url, values);
      toast(data.message || `${message}${data.reference ? ` Reference: ${data.reference}` : ''}`);
      after?.();
      return true;
    } catch (e) { toast(errorText(e), true); return false; }
  };
}
const useMe = () => {
  const { user } = useAuth();
  return user?.role === 'PATIENT' ? { name: user.patient.name, mobile: user.patient.mobile } : {};
};

export function EnquiryModal({ type, extra = {}, onClose }) {
  const me = useMe();
  const send = useSubmit('/enquiries', 'Enquiry sent.', onClose);
  const fields = [
    { name: 'name', label: 'Name', required: true },
    { name: 'mobile', label: 'Mobile', ...mobileProps },
    { name: 'subject', label: type === 'Pharmacy' ? 'Medicine name' : 'Subject', required: type === 'Pharmacy' },
    { name: 'preferredDate', label: 'Preferred date', type: 'date', min: today() },
    ...(type === 'Pharmacy' ? [{ name: 'prescription', label: 'Prescription (optional, max 1 MB)', type: 'file', accept: 'image/png,image/jpeg,application/pdf', wide: true }] : []),
    { name: 'message', label: 'Message', type: 'textarea', required: true },
  ];
  return (
    <Modal title={`${type} enquiry`} onClose={onClose}>
      <Form fields={fields} initial={{ ...me, subject: extra.subject }} submit="Send Enquiry" onSubmit={(v) => send({ ...v, ...extra, subject: v.subject, type })} />
    </Modal>
  );
}

export function CallbackForm({ onDone }) {
  const me = useMe();
  const send = useSubmit('/consultations', 'Callback requested.', onDone);
  const fields = [
    { name: 'name', label: 'Name', required: true },
    { name: 'mobile', label: 'Mobile', ...mobileProps },
    { name: 'type', label: 'Consultation type', type: 'select', required: true, options: [{ value: 'Phone', label: 'Phone consultation' }, { value: 'WhatsApp', label: 'WhatsApp consultation' }, { value: 'In-person', label: 'In-person consultation' }] },
    { name: 'preferredDate', label: 'Preferred date', type: 'date', min: today() },
    { name: 'preferredTime', label: 'Preferred time', type: 'time' },
    { name: 'reason', label: 'Reason for enquiry', type: 'textarea', required: true },
  ];
  return <Form fields={fields} initial={me} submit="Request Callback" onSubmit={send} reset />;
}

export function CampModal({ camp, onClose }) {
  const me = useMe();
  const run = useAction(onClose);
  const fields = [
    { name: 'name', label: 'Name', required: true },
    { name: 'mobile', label: 'Mobile', ...mobileProps },
    { name: 'age', label: 'Age', type: 'number', min: 0, max: 120, required: true },
  ];
  return (
    <Modal title={`Register: ${camp.name}`} onClose={onClose}>
      <p>Camp date: {camp.date}. Your registration date is recorded automatically.</p>
      <Form fields={fields} initial={me} submit="Register" onSubmit={(v) => run('post', `/camps/${camp._id}/register`, v)} />
    </Modal>
  );
}
