import type { Paper } from "../types";

const ResearchCard = ({ paper }: { paper: Paper }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3 hover:shadow-md transition-shadow">
      <p className="font-medium text-blue-600 text-sm mb-1 leading-snug hover:text-blue-800 transition-colors">
         {paper.url ? (
             <a href={paper.url.startsWith('http') ? paper.url : `https://doi.org/${paper.url}`} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-start justify-between">
                 <span className="line-clamp-2">{paper.title}</span> 
                 <span className="flex-shrink-0 ml-2 font-bold text-lg">↗</span>
             </a>
         ) : paper.title}
      </p>
      <p className="text-xs text-gray-700 font-medium mb-1">
          {paper.authors || "Authors not listed"} {paper.year ? `(${paper.year})` : ''}
      </p>
      <p className="text-[10px] font-bold text-purple-600 uppercase tracking-wide mb-2">{paper.source}</p>
      {paper.abstract && (
         <p className="text-[11px] text-gray-500 line-clamp-3 leading-relaxed mt-2 p-2 bg-gray-50 rounded-md border border-gray-50">
             {paper.abstract}
         </p>
      )}
    </div>
  );
};

export default ResearchCard;