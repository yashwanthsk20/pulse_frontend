import CrudManager from '../components/CrudManager.jsx';
import { ICONS } from '../components/Cards.jsx';

export default function SpecialityManagement() {
  return (
    <CrudManager
      title="Specialities" path="specialities"
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'icon', label: 'Icon', type: 'select', options: Object.keys(ICONS) },
        { name: 'description', label: 'Description', type: 'textarea', required: true },
        { name: 'consultationInfo', label: 'Consultation information', type: 'textarea' },
        { name: 'image', label: 'Image (max 1 MB)', type: 'file', wide: true },
      ]}
      columns={[{ label: 'Name', value: (s) => s.name }, { label: 'Description', value: (s) => s.description }]}
    >
      <p className="alert">Assign doctors from the Doctors page. Speciality enquiries are listed under Enquiries.</p>
    </CrudManager>
  );
}
