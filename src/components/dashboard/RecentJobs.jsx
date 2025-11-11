import { FaCode, FaChartLine, FaDatabase, FaUser } from 'react-icons/fa';
import { recentJobPostings } from '../../data/Dashboard';

const RecentJobs = () => {
  const getIcon = (iconName) => {
    const icons = {
      code: FaCode,
      chart: FaChartLine,
      database: FaDatabase,
      user: FaUser,
    };
    return icons[iconName] || FaUser;
  };

  return (
    <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6">
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">Recent Job Postings</h2>
        <button className="text-xs sm:text-sm text-brand-600 hover:text-brand-700 font-semibold transition-colors">
          View All Jobs
        </button>
      </div>
      
      <div className="space-y-4">
        {recentJobPostings.map((job) => {
          const Icon = getIcon(job.icon);
          return (
            <div key={job.id} className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 border border-gray-200 hover:border-brand-300 hover:shadow-sm transition-all cursor-pointer">
              <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                <Icon className="text-brand-600 text-xl" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-gray-900 mb-1">{job.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {job.company} • {job.location}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md font-medium">
                        {job.type}
                      </span>
                      <span className="text-xs px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md font-medium">
                        {job.workMode}
                      </span>
                      <span className="text-xs px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md font-medium">
                        {job.salary}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-gray-500 mb-2">Posted {job.posted}</div>
                    <div className="inline-flex px-3 py-1.5 bg-brand-50 text-brand-700 rounded-full text-sm font-semibold">
                      {job.applicants} applicants
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentJobs;
