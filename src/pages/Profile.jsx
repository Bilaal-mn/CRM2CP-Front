import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Hash, 
  Calendar, 
  Moon, 
  Bell, 
  ShieldCheck,
  UserCircle,
  BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = ({ accounts, activities, contacts }) => {
  const user = {
    name: 'Jamie Santos',
    role: 'Sales Representative',
    email: 'jamie.santos@reliq.com',
    phone: '+1 212 555 0888',
    employeeId: 'RLQ-99201',
    joined: 'January 10, 2024',
    status: 'Active'
  };

  const stats = [
    { label: 'Accounts Managed', value: accounts.length, icon: User, color: 'text-indigo-600', bgColor: 'bg-indigo-50', path: '/accounts' },
    { label: 'Contacts Managed', value: contacts.length, icon: UserCircle, color: 'text-emerald-600', bgColor: 'bg-emerald-50', path: '/contacts' },
    { label: 'Activities Logged', value: activities.length, icon: BarChart3, color: 'text-purple-600', bgColor: 'bg-purple-50', path: '/activities' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="relative group">
            <div className="w-24 h-24 rounded-3xl bg-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-2xl shadow-indigo-200">
              JS
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-xl shadow-lg flex items-center justify-center border-2 border-white">
              <ShieldCheck size={18} className="text-emerald-500" />
            </div>
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-bold text-dark tracking-tight">{user.name}</h1>
            <div className="flex items-center gap-3">
              <span className="text-slate-400 font-bold text-sm uppercase tracking-wider">{user.role}</span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                <span className="text-[10px]">●</span> {user.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const CardContent = (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-all group hover:shadow-md hover:border-primary/30 cursor-pointer h-full">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.color} transition-transform group-hover:scale-110`}>
                  <stat.icon size={24} />
                </div>
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Performance</span>
              </div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-bold text-dark mt-1 tracking-tight">{stat.value}</h3>
            </div>
          );

          return (
            <Link key={index} to={stat.path}>{CardContent}</Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Information Card */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 bg-slate-50/30">
              <h3 className="font-bold text-dark flex items-center gap-2">
                <User size={18} className="text-primary" />
                <span>Professional Details</span>
              </h3>
            </div>
            <div className="grid grid-cols-2">
              <div className="p-8 border-r border-b border-slate-50 space-y-2">
                <p className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Mail size={12} /> Email
                </p>
                <p className="text-dark font-bold">{user.email}</p>
              </div>
              <div className="p-8 border-b border-slate-50 space-y-2">
                <p className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Phone size={12} /> Phone
                </p>
                <p className="text-dark font-bold">{user.phone}</p>
              </div>
              <div className="p-8 border-r border-slate-50 space-y-2">
                <p className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Hash size={12} /> Employee ID
                </p>
                <p className="text-dark font-bold">{user.employeeId}</p>
              </div>
              <div className="p-8 space-y-2">
                <p className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Calendar size={12} /> Joined Date
                </p>
                <p className="text-dark font-bold">{user.joined}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Preferences */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-4">
              Preferences
            </h3>
            
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                  <Moon size={18} />
                </div>
                <span className="text-sm font-bold text-dark">Dark Mode</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            {/* Notifications Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                  <Bell size={18} />
                </div>
                <span className="text-sm font-bold text-dark">Notifications</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>

          <button className="w-full bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-500 py-3 rounded-xl font-bold transition-all text-sm border border-slate-100 hover:border-rose-100">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
