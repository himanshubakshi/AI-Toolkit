import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Tool, Category, CATEGORY_BADGES } from '../types';

interface ToolCardProps {
  tool: Tool;
  onClick: (tool: Tool) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, onClick }) => {
  // Determine badge color based on category string matching
  let badgeClass = CATEGORY_BADGES[Category.All];
  if (tool.category === Category.Architect) badgeClass = CATEGORY_BADGES[Category.Architect];
  if (tool.category === Category.Builder) badgeClass = CATEGORY_BADGES[Category.Builder];
  if (tool.category === Category.Guardian) badgeClass = CATEGORY_BADGES[Category.Guardian];

  return (
    <div 
      onClick={() => onClick(tool)}
      className="group relative flex flex-col p-6 bg-white border border-slate-200 rounded-xl hover:shadow-lg hover:border-slate-300 transition-all duration-300 cursor-pointer h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-4xl">{tool.emoji}</span>
        <span className={`px-2 py-1 rounded-md text-xs font-medium uppercase tracking-wider ${badgeClass}`}>
          {tool.category.replace("The ", "")}
        </span>
      </div>
      
      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
        {tool.title}
      </h3>
      
      <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 mb-4 flex-grow">
        {tool.purpose}
      </p>

      <div className="flex items-center text-xs text-slate-400 font-medium mt-auto group-hover:text-slate-600 transition-colors">
        <span>Open Tool</span>
        <ChevronRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
      </div>
    </div>
  );
};

export default ToolCard;