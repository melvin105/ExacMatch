import StatsGrid from '../components/dashboard/StatsGrid';
import RecentJobs from '../components/dashboard/RecentJobs';
import RecentActivities from '../components/dashboard/RecentActivities';
import NewMatches from '../components/dashboard/NewMatches';
import ApplicationTrends from '../components/dashboard/ApplicationTrends';

const Dashboard = () => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-full">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
            <p className="text-sm sm:text-base text-gray-600">Welcome back, Sarah! Here's what's happening today.</p>
          </div>
          <div className="flex gap-2 sm:gap-3">
            <button className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Today
            </button>
            <button className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsGrid />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        {/* Recent Job Postings */}
        <RecentJobs />

        {/* Right Column */}
        <div className="space-y-4 sm:space-y-6">
          {/* Recent Activities */}
          <RecentActivities />

          {/* New Matches */}
          <NewMatches />
        </div>
      </div>

      {/* Application Trends Chart */}
      <ApplicationTrends />
    </div>
  );
};

export default Dashboard;
