import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarDays, Inbox, PhoneCall, ClipboardCheck, Siren, Stethoscope, HeartPulse, Boxes, Gift, Share2, Percent, Tent, UserCog, BarChart3, Settings, User, Megaphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const D = 'DOCTOR', R = 'RECEPTIONIST', M = 'MARKETING_STAFF', A = 'ACCOUNTS_STAFF';
const DEPTS = ['LAB_STAFF', 'PHARMACY_STAFF', 'DAYCARE_STAFF'];
const STAFF_MENU = [
  ['/admin', 'Dashboard', LayoutDashboard, [R, M]],
  ['/admin/patients', 'Patients', Users, [R]],
  ['/admin/appointments', 'Appointments', CalendarDays, [R, D]],
  ['/admin/enquiries', 'Enquiries', Inbox, [R, D, ...DEPTS]],
  ['/admin/callbacks', 'Callbacks', PhoneCall, [R, D]],
  ['/admin/followups', 'Follow-ups', ClipboardCheck, [R, D]],
  ['/admin/emergencies', 'Emergencies', Siren, [R, D]],
  ['/admin/doctors', 'Doctors', Stethoscope, []],
  ['/admin/specialities', 'Specialities', HeartPulse, []],
  ['/admin/services', 'Services', Boxes, ['LAB_STAFF', 'DAYCARE_STAFF']],
  ['/admin/loyalty', 'Loyalty', Gift, [A]],
  ['/admin/referrals', 'Referrals', Share2, [R, M]],
  ['/admin/offers', 'Offers', Percent, [M]],
  ['/admin/camps', 'Health Camps', Tent, [M]],
  ['/admin/banners', 'Ad Banners', Megaphone, [M]],
  ['/admin/staff', 'Staff', UserCog, []],
  ['/admin/reports', 'Reports', BarChart3, [R, M]],
  ['/admin/settings', 'Settings', Settings, []],
];
const PATIENT_MENU = [
  ['/patient', 'Dashboard', LayoutDashboard], ['/patient/appointments', 'My Appointments', CalendarDays], ['/patient/enquiries', 'My Enquiries', Inbox],
  ['/patient/loyalty', 'My Loyalty', Gift], ['/patient/referrals', 'My Referrals', Share2], ['/patient/profile', 'My Profile', User],
];

export default function Sidebar() {
  const { user } = useAuth();
  const menu = user.role === 'PATIENT' ? PATIENT_MENU
    : STAFF_MENU.filter(([, , , roles]) => user.role === 'SUPER_ADMIN' || roles.includes(user.role));
  return (
    <aside className="sidebar">
      {menu.map(([to, label, Icon]) => (
        <NavLink key={to} to={to} end={to === '/admin' || to === '/patient'}><Icon size={17} /> {label}</NavLink>
      ))}
    </aside>
  );
}
