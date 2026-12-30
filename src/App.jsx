import { useEffect, useState } from 'react';
import { Routes, Route, Outlet, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Sidebar from './components/Sidebar.jsx';
import NotificationBell from './components/NotificationBell.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import LoginSplash from './components/LoginSplash.jsx';
import AdBanner from './components/AdBanner.jsx';
import RoleWelcome from './components/RoleWelcome.jsx';
import { useMotion } from './components/Motion.jsx';
import BannerManagement from './admin/BannerManagement.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { api } from './services/api.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Specialities from './pages/Specialities.jsx';
import SpecialityDetails from './pages/SpecialityDetails.jsx';
import Services from './pages/Services.jsx';
import Doctors from './pages/Doctors.jsx';
import Appointments from './pages/Appointments.jsx';
import Offers from './pages/Offers.jsx';
import HealthCamps from './pages/HealthCamps.jsx';
import Loyalty from './pages/Loyalty.jsx';
import Contact from './pages/Contact.jsx';
import Emergency from './pages/Emergency.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import PatientDashboard from './patient/PatientDashboard.jsx';
import MyAppointments from './patient/MyAppointments.jsx';
import MyEnquiries from './patient/MyEnquiries.jsx';
import MyLoyalty from './patient/MyLoyalty.jsx';
import MyReferrals from './patient/MyReferrals.jsx';
import MyProfile from './patient/MyProfile.jsx';
import AdminDashboard from './admin/AdminDashboard.jsx';
import PatientManagement from './admin/PatientManagement.jsx';
import DoctorManagement from './admin/DoctorManagement.jsx';
import SpecialityManagement from './admin/SpecialityManagement.jsx';
import ServiceManagement from './admin/ServiceManagement.jsx';
import AppointmentManagement from './admin/AppointmentManagement.jsx';
import EnquiryManagement from './admin/EnquiryManagement.jsx';
import ConsultationManagement from './admin/ConsultationManagement.jsx';
import FollowUpManagement from './admin/FollowUpManagement.jsx';
import EmergencyManagement from './admin/EmergencyManagement.jsx';
import LoyaltyManagement from './admin/LoyaltyManagement.jsx';
import ReferralManagement from './admin/ReferralManagement.jsx';
import OfferManagement from './admin/OfferManagement.jsx';
import CampManagement from './admin/CampManagement.jsx';
import StaffManagement from './admin/StaffManagement.jsx';
import Reports from './admin/Reports.jsx';
import Settings from './admin/Settings.jsx';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function PublicLayout() {
  const [settings, setSettings] = useState({});
  const { pathname } = useLocation();
  useEffect(() => { api.get('/settings/public').then((r) => setSettings(r.data)).catch(() => {}); }, []);
  return (
    <>
      <Header />
      <main className="container"><div className="page-anim" key={pathname}><Outlet context={settings} /></div></main>
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsapp} />
    </>
  );
}

function PortalLayout() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  return (
    <>
      <Header />
      <div className="portal">
        <Sidebar />
        <section className="portal-body">
          <RoleWelcome><NotificationBell /></RoleWelcome>
          {user.role === 'PATIENT' && <AdBanner />}
          <div className="page-anim" key={pathname}><Outlet /></div>
        </section>
      </div>
    </>
  );
}

const guard = (roles, page) => <ProtectedRoute roles={roles}>{page}</ProtectedRoute>;
const desk = ['RECEPTIONIST'];
const departments = ['LAB_STAFF', 'PHARMACY_STAFF', 'DAYCARE_STAFF'];

export default function App() {
  useMotion();
  return (
    <>
      <ScrollTop />
      <LoginSplash />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/specialities" element={<Specialities />} />
          <Route path="/specialities/:id" element={<SpecialityDetails />} />
          <Route path="/services" element={<Services />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/camps" element={<HealthCamps />} />
          <Route path="/loyalty" element={<Loyalty />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route path="/patient" element={guard(['PATIENT'], <PortalLayout />)}>
          <Route index element={<PatientDashboard />} />
          <Route path="appointments" element={<MyAppointments />} />
          <Route path="enquiries" element={<MyEnquiries />} />
          <Route path="loyalty" element={<MyLoyalty />} />
          <Route path="referrals" element={<MyReferrals />} />
          <Route path="profile" element={<MyProfile />} />
        </Route>
        <Route path="/admin" element={guard(null, <PortalLayout />)}>
          <Route index element={guard([...desk, 'MARKETING_STAFF'], <AdminDashboard />)} />
          <Route path="patients" element={guard(desk, <PatientManagement />)} />
          <Route path="appointments" element={guard([...desk, 'DOCTOR'], <AppointmentManagement />)} />
          <Route path="enquiries" element={guard([...desk, 'DOCTOR', ...departments], <EnquiryManagement />)} />
          <Route path="callbacks" element={guard([...desk, 'DOCTOR'], <ConsultationManagement />)} />
          <Route path="followups" element={guard([...desk, 'DOCTOR'], <FollowUpManagement />)} />
          <Route path="emergencies" element={guard([...desk, 'DOCTOR'], <EmergencyManagement />)} />
          <Route path="doctors" element={guard([], <DoctorManagement />)} />
          <Route path="specialities" element={guard([], <SpecialityManagement />)} />
          <Route path="services" element={guard(['LAB_STAFF', 'DAYCARE_STAFF'], <ServiceManagement />)} />
          <Route path="loyalty" element={guard(['ACCOUNTS_STAFF'], <LoyaltyManagement />)} />
          <Route path="referrals" element={guard([...desk, 'MARKETING_STAFF'], <ReferralManagement />)} />
          <Route path="offers" element={guard(['MARKETING_STAFF'], <OfferManagement />)} />
          <Route path="camps" element={guard(['MARKETING_STAFF'], <CampManagement />)} />
          <Route path="banners" element={guard(['MARKETING_STAFF'], <BannerManagement />)} />
          <Route path="staff" element={guard([], <StaffManagement />)} />
          <Route path="reports" element={guard([...desk, 'MARKETING_STAFF'], <Reports />)} />
          <Route path="settings" element={guard([], <Settings />)} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
