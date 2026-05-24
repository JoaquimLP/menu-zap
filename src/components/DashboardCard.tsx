'use client';

import React from 'react';

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description?: string;
  change?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
}

/**
 * A beautiful card component for showing metric statistics in the admin dashboard.
 * Designed with a premium look, support for changes metrics, and smooth entrance.
 * 
 * @param {DashboardCardProps} props The props of the component.
 */
export default function DashboardCard({
  title,
  value,
  icon,
  description,
  change,
  className = '',
}: DashboardCardProps) {
  return (
    <div 
      className={`p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-start justify-between gap-4 ${className}`}
    >
      <div className="flex-grow min-w-0">
        <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider block">
          {title}
        </span>
        <span className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mt-2 block tracking-tight">
          {value}
        </span>
        
        {/* Helper bottom metrics description or change metrics */}
        {change && (
          <div className="flex items-center gap-1.5 mt-2">
            <span 
              className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                change.isPositive 
                  ? 'text-brand-green-600 bg-brand-green-50' 
                  : 'text-rose-600 bg-rose-50'
              }`}
            >
              {change.value}
            </span>
            {description && (
              <span className="text-slate-400 text-[11px] font-medium truncate">
                {description}
              </span>
            )}
          </div>
        )}

        {!change && description && (
          <span className="text-slate-400 text-xs mt-2 block font-medium truncate">
            {description}
          </span>
        )}
      </div>

      {/* Styled icon bubble */}
      <div className="p-3.5 rounded-xl bg-slate-50 text-brand-orange-500 border border-slate-100 flex-shrink-0">
        {icon}
      </div>
    </div>
  );
}
