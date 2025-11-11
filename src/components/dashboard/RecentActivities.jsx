import { FaCheck, FaEdit, FaUsers } from 'react-icons/fa';
import { recentActivities } from '../../data/Dashboard';

const RecentActivities = () => {
  const getActivityIcon = (type) => {
    const icons = {
      hired: FaCheck,
      updated: FaEdit,
      application: FaUsers
    };
    return icons[type] || FaUsers;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6">
      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-5">Recent Activities</h2>
      <div className="space-y-4 sm:space-y-5">
        {recentActivities.map((activity) => {
          const ActivityIcon = getActivityIcon(activity.type);
          return (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-0.5">
                <ActivityIcon className="text-brand-600 text-xs sm:text-sm" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm text-gray-900 leading-relaxed">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1.5">{activity.timestamp}</p>
              </div>
            </div>
          );
        })}
      </div>
      <button className="w-full mt-4 sm:mt-5 pt-4 border-t border-gray-200 text-xs sm:text-sm text-brand-600 hover:text-brand-700 font-semibold transition-colors">
        View All Activities
      </button>
    </div>
  );
};

export default RecentActivities;
