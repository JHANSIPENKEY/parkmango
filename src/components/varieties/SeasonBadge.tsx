import React from 'react';
import { Calendar } from 'lucide-react';

interface SeasonBadgeProps {
  season: string;
  className?: string;
}

export const SeasonBadge: React.FC<SeasonBadgeProps> = ({ season, className = '' }) => {
  const s = season.toLowerCase();

  let colorClasses = 'bg-amber-100/80 text-amber-900 border-amber-200/80';

  if (s.includes('early')) {
    colorClasses = 'bg-emerald-100/90 text-emerald-950 border-emerald-300';
  } else if (s.includes('mid')) {
    colorClasses = 'bg-amber-100 text-amber-950 border-amber-300';
  } else if (s.includes('late')) {
    colorClasses = 'bg-rose-100/90 text-rose-950 border-rose-300';
  } else if (s.includes('year') || s.includes('spring')) {
    colorClasses = 'bg-teal-100 text-teal-950 border-teal-300';
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${colorClasses} ${className}`}
    >
      <Calendar className="w-3 h-3 opacity-70" />
      <span>{season}</span>
    </span>
  );
};
