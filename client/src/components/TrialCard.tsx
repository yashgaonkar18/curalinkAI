import type { Trial } from "../types";

const TrialCard = ({ trial }: { trial: Trial }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-1 gap-2">
          <p className="font-medium text-gray-800 text-sm leading-snug">{trial.title}</p>
          {trial.url && (
            <a href={trial.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-700 flex-shrink-0 text-xl font-bold px-2">
               ↗
            </a>
          )}
      </div>
      <div className="flex items-center gap-2 mb-2 text-xs">
        <span className={`w-2 h-2 rounded-full ${trial.status?.toUpperCase().includes('RECRUITING') ? 'bg-green-400' : 'bg-blue-400'}`}></span>
        <p className="text-gray-500 font-medium">{trial.status} • {trial.location || 'Location missing'}</p>
      </div>
      {trial.criteria && (
          <p className="text-[11px] text-gray-500 line-clamp-3 bg-gray-50 p-2 rounded-md border border-gray-100 mt-2">
             <span className="font-semibold text-gray-700">Criteria:</span> {trial.criteria}
          </p>
      )}
    </div>
  );
};

export default TrialCard;