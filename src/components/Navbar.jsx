import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
    const { user, isAuthenticated, logout } = useUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleLogoClick = () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        
        switch (user?.role) {
            case 'admin':
                navigate('/admin/dashboard');
                break;
            case 'worker':
                navigate('/worker/dashboard');
                break;
            case 'user':
            default:
                navigate('/user/homepage');
                break;
        }
    };

    const renderNavLinks = () => {
        if (!isAuthenticated) return null;

        switch (user?.role) {
            case 'admin':
                return (
                    <>
                        <li><a onClick={() => navigate('/admin/dashboard')}>Dashboard</a></li>
                        <li><a onClick={() => navigate('/admin/users')}>Manage Users</a></li>
                        <li><a onClick={() => navigate('/admin/booking')}>Manage Bookings</a></li>
                    </>
                );
            case 'worker':
                return (
                    <>
                        <li><a onClick={() => navigate('/worker/dashboard')}>Home</a></li>
                    </>
                );
            case 'user':
            default:
                return (
                    <>
                        <li><a onClick={() => navigate('/user/homepage')}>Home</a></li>
                        <li><a onClick={() => navigate('/user/appointments')}>Your Appointment</a></li>
                    </>
                );
        }
    };

    const renderDropdownMenu = () => {
        if (!isAuthenticated) return null;

        return (
            <ul className="bg-base-100 rounded-t-none p-2">
                {/* Show Settings only for users and workers, not admins */}
                {user?.role !== 'admin' && (
                    <li><a onClick={() => navigate('/settings')}>Settings</a></li>
                )}
                <li><a onClick={handleLogout}>Logout</a></li>
            </ul>
        );
    };

    return(
        <div className="navbar bg-base-100 shadow-sm">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl" onClick={handleLogoClick}>CleanGAadi</a>
          </div>
          <div className="flex-none">
            <ul className="menu menu-horizontal px-1">
              {isAuthenticated && (
                <>
                  {renderNavLinks()}
                  <li>
                    <details>
                      <summary>{user?.firstname || 'User'}</summary>
                      {renderDropdownMenu()}
                    </details>
                  </li>
                </>
              )}
              {!isAuthenticated && (
                <li><a onClick={() => navigate('/login')}>Login</a></li>
              )}
            </ul>
          </div>
        </div>
    )
}