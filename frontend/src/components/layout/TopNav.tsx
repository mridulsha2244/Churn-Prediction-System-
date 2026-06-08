import { Search, Bell, History, HelpCircle } from 'lucide-react';

export default function TopNav({ title }: { title: string }) {
  return (
    <header aria-label={title} className="bg-white/50 backdrop-blur-sm border-b border-gray-200 py-4 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex-1 max-w-xl">
        <div className="relative flex items-center">
          <Search className="absolute left-3 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search analytics or customers..." 
            className="w-full bg-gray-100/80 border-transparent rounded-full py-2 pl-10 pr-4 text-sm focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6 ml-4">
        <button className="text-gray-500 hover:text-gray-900 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <button className="text-gray-500 hover:text-gray-900 transition-colors">
          <History size={20} />
        </button>
        <button className="text-gray-500 hover:text-gray-900 transition-colors">
          <HelpCircle size={20} />
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold overflow-hidden shadow-sm">
             <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover"/>
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:block">Alex Rivera</span>
        </div>
      </div>
    </header>
  );
}
