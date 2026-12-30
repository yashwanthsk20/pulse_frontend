import DataTable, { Badge } from '../components/DataTable.jsx';
import Loader from '../components/Loader.jsx';
import { useFetch } from '../services/api.js';

export default function MyEnquiries() {
  const enquiries = useFetch('/enquiries');
  const calls = useFetch('/consultations');
  const columns = (text) => [
    { label: 'Reference', value: (x) => x.reference },
    { label: 'Type', value: (x) => x.type },
    { label: 'Message', value: text },
    { label: 'Status', value: (x) => x.status, render: (x) => <Badge>{x.status}</Badge> },
  ];
  return (
    <>
      <h2>My Enquiries</h2>
      <Loader {...enquiries}><DataTable rows={enquiries.data} columns={columns((x) => x.message)} /></Loader>
      <h2>My Callback Requests</h2>
      <Loader {...calls}><DataTable rows={calls.data} columns={columns((x) => x.reason)} /></Loader>
    </>
  );
}
