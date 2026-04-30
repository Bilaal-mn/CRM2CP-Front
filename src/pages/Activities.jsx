import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ChevronRight, Activity as ActivityIcon } from 'lucide-react';

const Activities = ({ activities, contacts }) => {
  // Map activities to include contact names for display
  const enrichedActivities = activities.map(activity => {
    const contact = contacts.find(c => c.id === activity.contactId);
    return {
      ...activity,
      contactName: contact ? contact.name : 'Unknown Contact',
      contactColor: contact ? contact.color : 'bg-slate-200'
    };
  }).sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort newest first

  const getTypeStyle = (type) => {
    switch (type) {
      case 'Call': return 'bg-indigo-50 text-indigo-600';
      case 'Email': return 'bg-emerald-50 text-emerald-600';
      case 'Meeting': return 'bg-purple-50 text-purple-600';
      case 'Note': return 'bg-amber-50 text-amber-600';
      default: return 'bg-slate-50 text-slate-600';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Area */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark">Activities</h1>
          <p className="text-slate-400 text-sm font-medium">Track all client interactions and updates.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-dark px-4 py-2 rounded-lg font-bold border border-slate-200 transition-all text-sm">
            <Filter size={18} className="text-slate-400" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search activities..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-80 transition-all"
            />
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            Total: {enrichedActivities.length} Activities
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Activity</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contact</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {enrichedActivities.map((activity) => (
                <tr key={activity.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary rounded-full ring-4 ring-indigo-50"></div>
                      </div>
                      <Link to={`/activities/${activity.id}`} className="font-bold text-dark text-sm leading-snug hover:text-primary transition-colors cursor-pointer">
                        {activity.title}
                      </Link>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link 
                      to={`/contacts/${activity.contactId}`}
                      className="inline-flex items-center gap-2 group/link"
                    >
                      <div className={`w-6 h-6 rounded-md ${activity.contactColor} flex items-center justify-center text-[10px] font-bold text-white shadow-sm`}>
                        {activity.contactName.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </div>
                      <span className="text-sm font-bold text-slate-500 group-hover/link:text-primary transition-colors">
                        {activity.contactName}
                      </span>
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-dark">{activity.date}</p>
                      <p className="text-[10px] font-medium text-slate-400 uppercase tracking-tight">{activity.time}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight ${getTypeStyle(activity.type)}`}>
                      {activity.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-300 hover:text-primary transition-colors">
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Activities;
