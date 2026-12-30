import DataTable, { Badge } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import { useAction } from '../components/Toast.jsx';
import { useFetch } from '../services/api.js';

export default function MyAppointments() {
  const list = useFetch('/appointments');
  const run = useAction(list.reload);
  const cancel = (a) => window.confirm(`Cancel appointment ${a.reference}?`) && run('patch', `/appointments/${a._id}/status`, { status: 'Cancelled' }, 'Appointment cancelled');
  return (
    <>
      <h2>My Appointments</h2>
      <Loader {...list}>
        <DataTable rows={list.data} columns={[
          { label: 'Reference', value: (a) => a.reference },
          { label: 'Doctor', value: (a) => a.doctor?.name },
          { label: 'Date and time', value: (a) => `${a.date} ${a.time}` },
          { label: 'Status', value: (a) => a.status, render: (a) => <Badge>{a.status}</Badge> },
          { label: 'Action', render: (a) => ['Pending', 'Confirmed', 'Rescheduled'].includes(a.status) && <button className="btn btn-sm btn-light" onClick={() => cancel(a)}>Cancel</button> },
        ]} />
      </Loader>
    </>
  );
}
