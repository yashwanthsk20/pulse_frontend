import CrudManager from '../components/CrudManager.jsx';
import DataTable from '../components/DataTable.jsx';
import { useAction } from '../components/Toast.jsx';
import { useFetch } from '../services/api.js';

export default function CampManagement() {
  const registrations = useFetch('/camp-registrations');
  const run = useAction(registrations.reload);
  return (
    <CrudManager
      title="Health Camps" path="camps" flag="published" flagLabels={['Published', 'Unpublished']}
      fields={[
        { name: 'name', label: 'Camp name', required: true },
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'timing', label: 'Timing', required: true },
        { name: 'location', label: 'Location', required: true },
        { name: 'facilities', label: 'Facilities' },
        { name: 'completed', label: 'Camp completed', type: 'checkbox' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'image', label: 'Camp image (max 1 MB)', type: 'file', wide: true },
      ]}
      defaults={{ completed: false }}
      columns={[
        { label: 'Camp', value: (c) => c.name },
        { label: 'Date', value: (c) => c.date },
        { label: 'Location', value: (c) => c.location },
        { label: 'Completed', value: (c) => (c.completed ? 'Yes' : 'No') },
      ]}
    >
      <h2>Registrations</h2>
      <DataTable rows={registrations.data} columns={[
        { label: 'Camp', value: (r) => r.camp?.name },
        { label: 'Name', value: (r) => r.name },
        { label: 'Mobile', value: (r) => r.mobile },
        { label: 'Age', value: (r) => r.age },
        { label: 'Registered on', value: (r) => r.createdAt.slice(0, 10) },
        { label: 'Attendance', render: (r) => <button className={`btn btn-sm ${r.attended ? 'btn-green' : 'btn-light'}`} onClick={() => run('patch', `/camp-registrations/${r._id}`, { attended: !r.attended })}>{r.attended ? 'Attended' : 'Mark attended'}</button> },
      ]} />
    </CrudManager>
  );
}
