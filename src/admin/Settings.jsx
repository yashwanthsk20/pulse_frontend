import Form from '../components/Form.jsx';
import Loader from '../components/Loader.jsx';
import { useAction } from '../components/Toast.jsx';
import { useFetch } from '../services/api.js';

export default function Settings() {
  const settings = useFetch('/settings', null);
  const run = useAction(settings.reload);
  const number = (name, label) => ({ name, label, type: 'number', min: 0, required: true });
  return (
    <>
      <h2>Settings</h2>
      <Loader {...settings}>
        {settings.data && (
          <div className="card">
            <Form submit="Save Settings" initial={settings.data} onSubmit={(v) => run('put', '/settings', v, 'Settings saved')} fields={[
              { name: 'hospitalPhone', label: 'Hospital phone' },
              { name: 'whatsapp', label: 'WhatsApp number (with 91)' },
              { name: 'address', label: 'Address', wide: true },
              { name: 'ownerName', label: 'Owner name (About page)' },
              { name: 'ownerTitle', label: 'Owner title' },
              { name: 'ownerMessage', label: 'Message from the owner', type: 'textarea' },
              { name: 'ownerPhoto', label: 'Owner photo (JPG, PNG or WEBP, max 1 MB)', type: 'file', wide: true },
              number('visitPoints', 'Points per consultation'),
              number('servicePoints', 'Points per lab or other service'),
              number('referralPoints', 'Referral reward points'),
              number('minRedeem', 'Minimum redemption'),
              number('expiryDays', 'Point expiry in days (0 = never)'),
            ]} />
          </div>
        )}
      </Loader>
    </>
  );
}
