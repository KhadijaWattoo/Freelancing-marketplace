import { useAuth } from '@/contexts/AuthContext';
import UserDashboard from './dashboard/UserDashboard';
import FreelancerDashboard from './dashboard/FreelancerDashboard';
import AdminDashboard from './dashboard/AdminDashboard';
import { Navigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case 'user':
      return <UserDashboard />;
    case 'freelancer':
      return <FreelancerDashboard />;
    case 'admin':
      return <AdminDashboard />;
    default:
      return <Navigate to="/login" replace />;
  }
}
