import { useNavigate, useLocation } from 'react-router-dom';
import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaBriefcase,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from 'react-icons/fa';

const Sidebar = ({ onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const mainMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FaHome, path: '/dashboard' },
    { id: 'candidates', label: 'Candidates', icon: FaUsers, path: '/candidates' },
    { id: 'companies', label: 'Companies', icon: FaBuilding, path: '/companies' },
    { id: 'jobs', label: 'Job Listings', icon: FaBriefcase, path: '/jobs' },
    { id: 'analytics', label: 'Analytics', icon: FaChartBar, path: '/analytics' },
    { id: 'settings', label: 'Settings', icon: FaCog, path: '/settings' },
  ];

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard' || location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
      {/* Sidebar Menu Section */}
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-3">
          <ul className="flex flex-col space-y-1">
            {mainMenuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <li key={item.id}>
                  <button
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                      active
                        ? 'bg-brand-600 text-white font-semibold shadow-md'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <Icon className={`mr-3 text-lg ${active ? 'text-white' : 'text-gray-600'}`} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Logout Section (fixed bottom) */}
      <div className="px-3 py-4 border-t border-gray-200 bg-white shrink-0">
        <button
          onClick={handleLogout}
          className="w-full flex items-center text-left px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200"
        >
          <FaSignOutAlt className="mr-3 text-lg text-gray-600" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
