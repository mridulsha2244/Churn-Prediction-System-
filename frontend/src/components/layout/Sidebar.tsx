import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Zap, TrendingUp, Activity, Settings, HelpCircle, User } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (current: string) => path === current;

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Customer Analytics', path: '/analytics', icon: Users },
    { name: 'Churn Prediction', path: '/predictions', icon: Activity },
    { name: 'Retention Strategies', path: '/strategies', icon: Zap },
    { name: 'Model Evaluation', path: '/evaluation', icon: TrendingUp },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-blue-700 flex flex-col leading-tight">
          <span>ChurnGuard</span>
          <span className="text-sm font-normal text-gray-500">Enterprise Suite</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                active 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon size={20} className={active ? 'text-blue-600' : 'text-gray-400'} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 space-y-1">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
          <Settings size={20} className="text-gray-400" /> Settings
        </button>
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
          <HelpCircle size={20} className="text-gray-400" /> Help Center
        </button>
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
          <User size={20} className="text-gray-400" /> Account
        </button>
      </div>
    </aside>
  );
}
