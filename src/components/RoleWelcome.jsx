import { useAuth } from '../context/AuthContext.jsx';
import { ROLE_LOOK } from './LoginSplash.jsx';
import { Heartbeat } from './Motion.jsx';

export default function RoleWelcome({ children }) {
  const { user } = useAuth();
  const [Icon, theme] = ROLE_LOOK[user.role];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return (
    <div className={`welcome theme-${theme}`}>
      <span className="welcome-icon"><Icon size={28} /></span>
      <div>
        <h3>{greeting}, {user.name}</h3>
        <small>{user.role === 'SUPER_ADMIN' ? 'Owner' : user.role.replaceAll('_', ' ').toLowerCase()}</small>
      </div>
      <Heartbeat />
      {children}
    </div>
  );
}
