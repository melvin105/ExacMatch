import { FaUsers, FaBriefcase, FaFileAlt, FaCalendar, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { dashboardStats } from '../../data/Dashboard';

const StatsGrid = () => {
  const getIcon = (iconName) => {
    const icons = {
      users: FaUsers,
      briefcase: FaBriefcase,
      file: FaFileAlt,
      calendar: FaCalendar,
    };
    return icons[iconName] || FaUsers;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
      {dashboardStats.map((stat) => {
        const Icon = getIcon(stat.icon);
        const isPositive = stat.changeType === 'positive';
        return (
          <div key={stat.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <span className="text-xs sm:text-sm font-medium text-gray-600">{stat.title}</span>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                <Icon className={`text-base sm:text-lg ${isPositive ? 'text-brand-600' : 'text-red-500'}`} />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
            <div className={`text-xs sm:text-sm font-medium flex items-center gap-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? <FaArrowUp className="text-xs" /> : <FaArrowDown className="text-xs" />}
              <span>{stat.change}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsGrid;
