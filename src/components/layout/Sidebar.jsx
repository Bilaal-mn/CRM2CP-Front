import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserCircle, 
  Settings, 
  Activity
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Users, label: 'Accounts', path: '/accounts' },
    { icon: UserCircle, label: 'Contacts', path: '/contacts' },
    { icon: Activity, label: 'Activities', path: '/activities' },
  ];

  return (
    <div className="w-64 h-screen bg-dark text-white flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <Activity size={20} className="text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">Reliq</span>
      </div>

      <nav className="flex-1 px-4 py-4">
        <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-4 px-2">
          Main
        </div>
        <ul className="space-y-1">
          {menuItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-primary text-white font-bold shadow-lg shadow-primary/20' 
                    : 'text-muted hover:bg-slate-800 hover:text-white'}
                `}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="text-xs font-semibold text-muted uppercase tracking-wider mt-8 mb-4 px-2">
          System
        </div>
        <ul className="space-y-1">
          <li>
            <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted hover:bg-slate-800 hover:text-white transition-colors">
              <Settings size={20} />
              <span className="font-medium">Settings</span>
            </a>
          </li>
        </ul>
      </nav>

      {/* Profile Section */}
      <div className="p-4 border-t border-slate-800">
        <Link 
          to="/profile"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800/50 transition-all group"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-indigo-900/20 group-hover:scale-105 transition-transform">
            JS
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">Jamie Santos</p>
            <p className="text-[10px] font-medium text-slate-500 truncate uppercase tracking-widest">Sales Rep</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
