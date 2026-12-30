import CrudManager from '../components/CrudManager.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function ServiceManagement() {
  const { user } = useAuth();
  const category = { LAB_STAFF: 'Laboratory', DAYCARE_STAFF: 'Day Care' }[user.role];
  return (
    <CrudManager
      title="Services and Tests" path="services" defaults={{ category: category || 'Laboratory', discountPct: 0 }}
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'category', label: 'Category', type: 'select', options: category ? [category] : ['OP Consultation', 'Laboratory', 'Pharmacy', 'Day Care'], required: true },
        { name: 'price', label: 'Price (₹)', type: 'number', min: 0 },
        { name: 'discountPct', label: 'Discount %', type: 'number', min: 0, max: 100 },
        { name: 'description', label: 'Description', type: 'textarea' },
      ]}
      columns={[
        { label: 'Name', value: (s) => s.name },
        { label: 'Category', value: (s) => s.category },
        { label: 'Price', value: (s) => s.price ?? '-' },
        { label: 'Discount', value: (s) => `${s.discountPct}%` },
      ]}
    />
  );
}
