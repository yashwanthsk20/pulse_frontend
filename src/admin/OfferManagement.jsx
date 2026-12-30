import CrudManager from '../components/CrudManager.jsx';
import { useFetch, today } from '../services/api.js';

export default function OfferManagement() {
  const specialities = useFetch('/specialities');
  return (
    <CrudManager
      title="Offers" path="offers" defaults={{ startDate: today(), active: true }}
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'service', label: 'Service', type: 'select', required: true, options: ['OP Consultation', 'Laboratory', 'Pharmacy', 'Day Care', ...specialities.data.map((s) => s.name).filter((n) => n !== 'Pharmacy')] },
        { name: 'percentage', label: 'Discount %', type: 'number', min: 1, max: 100, required: true },
        { name: 'startDate', label: 'Valid from', type: 'date', required: true },
        { name: 'endDate', label: 'Valid till', type: 'date', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
      ]}
      columns={[
        { label: 'Title', value: (o) => o.title },
        { label: 'Service', value: (o) => o.service },
        { label: 'Discount', value: (o) => `${o.percentage}%` },
        { label: 'Validity', value: (o) => `${o.startDate} to ${o.endDate}${o.endDate < today() ? ' (Expired)' : ''}` },
      ]}
    />
  );
}
