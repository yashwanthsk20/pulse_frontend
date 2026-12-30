import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Siren } from 'lucide-react';
import { useFetch } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function NotificationBell() {
  const { user } = useAuth();
  const enabled = ['SUPER_ADMIN', 'RECEPTIONIST', 'DOCTOR'].includes(user.role);
  const { data, reload } = useFetch(enabled ? '/alerts' : null, {});

  useEffect(() => {
    const timer = setInterval(reload, 10000);
    return () => clearInterval(timer);
  }, [reload]);

  if (!enabled) return null;
  return (
    <div className="bell">
      {data.emergencies > 0 && <Link className="alert-pill" to="/admin/emergencies"><Siren size={16} /> {data.emergencies} urgent</Link>}
      <Link to="/admin/followups" title="Follow-ups due today and overdue">
        <Bell size={20} />
        {data.today + data.overdue > 0 && <em>{data.today + data.overdue}</em>}
      </Link>
    </div>
  );
}
