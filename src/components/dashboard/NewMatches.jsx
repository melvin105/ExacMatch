import { FaEye } from 'react-icons/fa';
import { newMatches } from '../../data/Dashboard';

const NewMatches = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-5 md:p-6">
      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-5">New Matches</h2>
      <div className="space-y-3">
        {newMatches.map((match) => (
          <div key={match.id} className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg border border-gray-200 hover:border-brand-300 hover:shadow-sm transition-all cursor-pointer bg-gray-50">
            <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
              <img 
                src={match.avatar} 
                alt={match.name}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs sm:text-sm font-semibold text-gray-900 truncate">{match.name}</div>
                <div className="text-xs text-gray-600">{match.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="text-xs sm:text-sm font-bold text-brand-600">{match.matchPercentage}%</div>
              <button className="p-1 sm:p-1.5 hover:bg-white rounded-md transition-colors">
                <FaEye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 hover:text-brand-600" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 text-xs sm:text-sm text-brand-600 hover:text-brand-700 font-semibold transition-colors">
        See More
      </button>
    </div>
  );
};

export default NewMatches;
