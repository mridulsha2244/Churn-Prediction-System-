import type { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: string;
  trendUp?: boolean;
  alert?: boolean;
  subtitle?: string;
}

export default function MetricCard({ title, value, icon, trend, trendUp, alert, subtitle }: MetricCardProps) {
  return (
    <div className={`bg-white rounded-xl border ${alert ? 'border-red-400 shadow-sm shadow-red-100' : 'border-gray-200 shadow-sm'} p-6 relative overflow-hidden flex flex-col justify-between`}>
      {alert && (
        <div className="absolute top-0 right-0 left-0 h-1 bg-red-500"></div>
      )}
      
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${alert ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-600'}`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center text-xs font-semibold px-2 py-1 rounded-full ${trendUp ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
            {trendUp ? '↗ ' : '↘ '} {trend}
          </div>
        )}
      </div>
      
      <div>
        <h3 className="text-sm font-medium text-gray-500 mb-1">{title}</h3>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        {subtitle && <p className="text-xs text-gray-400 mt-2">{subtitle}</p>}
      </div>
      
      {/* Small placeholder bar chart to mimic the mockup at the bottom of the cards */}
      <div className="mt-4 flex gap-1 items-end h-6 opacity-30">
        {[40, 70, 45, 90, 65, 85].map((h, i) => (
          <div key={i} className={`flex-1 rounded-t-sm ${alert ? 'bg-red-400' : 'bg-blue-400'}`} style={{ height: `${h}%` }}></div>
        ))}
      </div>
    </div>
  );
}
