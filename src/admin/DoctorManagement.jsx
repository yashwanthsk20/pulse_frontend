import CrudManager from '../components/CrudManager.jsx';
import { useFetch } from '../services/api.js';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00'];

export default function DoctorManagement() {
  const specialities = useFetch('/specialities');
  const fields = [
    { name: 'name', label: 'Doctor name', required: true },
    { name: 'qualifications', label: 'Qualifications', required: true },
    { name: 'specialization', label: 'Specialization', required: true },
    { name: 'fee', label: 'Consultation fee (₹)', type: 'number', min: 0, required: true },
    { name: 'type', label: 'Doctor status', type: 'select', options: ['Permanent', 'Visiting'], required: true },
    { name: 'availability', label: 'Availability note' },
    { name: 'photo', label: 'Profile photo (max 1 MB)', type: 'file' },
    { name: 'workingDays', label: 'Working days', type: 'multi', options: DAYS.map((label, value) => ({ label, value })) },
    { name: 'slots', label: 'Appointment slots', type: 'multi', options: SLOTS },
    { name: 'specialities', label: 'Specialities', type: 'multi', options: specialities.data.map((s) => ({ value: s._id, label: s.name })) },
  ];
  return (
    <CrudManager
      title="Doctors" path="doctors" fields={fields}
      defaults={{ type: 'Visiting', workingDays: [1, 2, 3, 4, 5, 6], slots: ['10:00', '10:30', '11:00'] }}
      toForm={(d) => ({ ...d, specialities: d.specialities.map((s) => s._id) })}
      columns={[
        { label: 'Name', value: (d) => d.name },
        { label: 'Specialization', value: (d) => d.specialization },
        { label: 'Type', value: (d) => d.type },
        { label: 'Fee', value: (d) => d.fee },
      ]}
    >
      <p className="alert">To give a new doctor a login, add a Doctor account on the Staff page.</p>
    </CrudManager>
  );
}
