import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, Plus } from 'lucide-react';

const Topbar = ({ onNewAccount }) => {
  const location = useLocation();
  
  const getTitle = () => {
    switch(location.pathname) {
      case '/accounts': return 'Accounts';
      case '/contacts': return 'Contacts';
      case '/activities': return 'Activities';
      case '/settings': return 'Settings';
      default: return 'Dashboard';
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-dark">{getTitle()}</h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-2 bg-surface rounded-lg border-none focus:ring-2 focus:ring-primary/20 outline-none w-64 text-sm transition-all"
          />
        </div>

        <button className="relative p-2 text-muted hover:text-dark transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
        </button>

        <button 
          onClick={onNewAccount}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors shadow-sm shadow-indigo-200"
        >
          <Plus size={18} />
          <span>New Account</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
