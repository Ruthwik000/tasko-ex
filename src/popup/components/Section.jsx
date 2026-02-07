import React from 'react';

const Section = ({ title, expanded, onToggle, children }) => {
  return (
    <div className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-zinc-800 transition-colors"
      >
        <span className="font-medium text-gray-100">{title}</span>
        <svg
          className={`w-5 h-5 text-orange-500 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {expanded && (
        <div className="px-4 py-3 border-t border-zinc-800 bg-black space-y-2">
          {children}
        </div>
      )}
    </div>
  );
};

export default Section;
