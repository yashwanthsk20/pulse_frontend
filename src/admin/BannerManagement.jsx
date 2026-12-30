import CrudManager from '../components/CrudManager.jsx';
import { today } from '../services/api.js';

export default function BannerManagement() {
  return (
    <CrudManager
      title="Ad Banners" path="advertisements" defaults={{ theme: 'violet', startDate: today(), ctaLink: '/offers', ctaText: 'View offer' }}
      fields={[
        { name: 'title', label: 'Headline', required: true },
        { name: 'badge', label: 'Small label (e.g. NEW OFFER)' },
        { name: 'subtitle', label: 'Short description', wide: true },
        { name: 'ctaText', label: 'Button text' },
        { name: 'ctaLink', label: 'Button opens', type: 'select', options: ['/offers', '/services', '/camps', '/appointments', '/specialities', '/patient/referrals', '/patient/loyalty'] },
        { name: 'theme', label: 'Colour', type: 'select', required: true, options: ['violet', 'ocean', 'emerald', 'sunset', 'royal'] },
        { name: 'image', label: 'Picture (optional, max 1 MB)', type: 'file' },
        { name: 'startDate', label: 'Show from', type: 'date', required: true },
        { name: 'endDate', label: 'Show until', type: 'date', required: true },
      ]}
      columns={[
        { label: 'Banner', value: (a) => a.title, render: (a) => <span className={`swatch theme-${a.theme}`}>{a.title}</span> },
        { label: 'Label', value: (a) => a.badge },
        { label: 'Dates', value: (a) => `${a.startDate} to ${a.endDate}` },
      ]}
    >
      <p className="alert">Active banners appear on the home page and at the top of every patient panel page.</p>
    </CrudManager>
  );
}
