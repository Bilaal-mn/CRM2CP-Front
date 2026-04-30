import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Edit3, 
  ChevronRight,
  Clock,
  User,
  Calendar,
  Activity as ActivityIcon
} from 'lucide-react';

const ActivityDetail = ({ activities, contacts, onEditActivity }) => {
  const { id } = useParams();
  
  // Find the activity
  const activity = activities.find(a => a.id === parseInt(id));

  // Find the contact
  const contact = activity ? contacts.find(c => c.id === activity.contactId) : null;

  if (!activity) return <div className="p-8">Activity not found</div>;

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
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm">
        <Link to="/activities" className="text-slate-400 hover:text-dark transition-colors">Activities</Link>
        <ChevronRight size={14} className="text-slate-300" />
        <span className="font-bold text-dark">{activity.type} Details</span>
      </nav>

      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-primary shadow-xl shadow-indigo-100/30">
            <ActivityIcon size={32} />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-dark tracking-tight">{activity.title}</h1>
            <div className="flex items-center gap-3">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight ${getTypeStyle(activity.type)}`}>
                {activity.type}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                <span className="text-[10px]">●</span> Completed
              </span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => onEditActivity(activity)}
          className="flex items-center gap-2 bg-white hover:bg-slate-50 text-dark px-5 py-2.5 rounded-xl font-bold border border-slate-200 transition-all shadow-sm"
        >
          <Edit3 size={18} />
          <span>Edit Activity</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Card */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 bg-slate-50/30">
              <h3 className="font-bold text-dark">Activity Details</h3>
            </div>
            
            {/* Metadata Row */}
            <div className="grid grid-cols-3 divide-x divide-slate-50">
              <div className="p-6 space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                  <ActivityIcon size={12} />
                  <span>Type</span>
                </div>
                <p className="text-dark font-bold text-sm">{activity.type}</p>
              </div>
              <div className="p-6 space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                  <Calendar size={12} />
                  <span>Date/Time</span>
                </div>
                <p className="text-dark font-bold text-sm">{activity.date} • {activity.time}</p>
              </div>
              <div className="p-6 space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                  <User size={12} />
                  <span>Associated Contact</span>
                </div>
                {contact ? (
                  <Link to={`/contacts/${contact.id}`} className="text-primary font-bold text-sm hover:underline">
                    {contact.name}
                  </Link>
                ) : (
                  <p className="text-slate-400 text-sm">Unknown</p>
                )}
              </div>
            </div>

            {/* Description/Notes Area */}
            <div className="p-8 border-t border-slate-50 bg-slate-50/10">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Description / Notes</div>
              <div className="prose prose-slate max-w-none">
                <p className="text-dark text-lg leading-relaxed font-medium">
                  {activity.title}
                </p>
                <p className="text-slate-500 text-sm mt-4 leading-relaxed">
                  Detailed logs of the interaction. Discussed product roadmap, renewal pricing for Q3, and collected feedback on the recent dashboard release. The client is interested in moving forward with the expansion plan pending final approval from their CTO.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Link */}
          {contact && (
            <Link 
              to={`/contacts/${contact.id}`}
              className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
            >
              <span>Back to {contact.name}'s Profile</span>
              <ChevronRight size={18} />
            </Link>
          )}
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-4">Log Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-500 flex items-center gap-2">
                  <User size={14} className="text-slate-400" /> Created By
                </span>
                <span className="font-bold text-dark">Jamie Santos</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-500 flex items-center gap-2">
                  <Clock size={14} className="text-slate-400" /> Duration
                </span>
                <span className="font-bold text-dark">15 mins</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityDetail;
