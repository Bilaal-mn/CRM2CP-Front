import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Plus, 
  Edit3, 
  ChevronRight,
} from 'lucide-react';

const ContactDetail = ({ contacts, activities, onAddActivity, onEditContact }) => {
  const { id } = useParams();
  
  // Find the contact
  const contact = contacts.find(c => c.id === parseInt(id));

  // Filter activities for this contact
  const contactActivities = activities.filter(a => a.contactId === parseInt(id));

  if (!contact) return <div className="p-8">Contact not found</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm">
        <Link to="/contacts" className="text-slate-400 hover:text-dark transition-colors">Contacts</Link>
        <ChevronRight size={14} className="text-slate-300" />
        <span className="font-bold text-dark">{contact.name}</span>
      </nav>

      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className={`w-20 h-20 rounded-2xl ${contact.color || 'bg-primary'} flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-primary/10`}>
            {contact.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-bold text-dark tracking-tight">{contact.name}</h1>
            <div className="flex items-center gap-4">
              <Link to="#" className="text-primary font-bold text-sm hover:underline">
                • {contact.account}
              </Link>
              <span className={`flex items-center gap-1.5 text-xs font-bold ${contact.status === 'Active' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500 bg-slate-50'} px-2 py-1 rounded-full`}>
                <span className="text-[10px]">●</span> {contact.status}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onAddActivity(contact)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-200"
          >
            <Plus size={18} />
            <span>Add Activity</span>
          </button>
          <button 
            onClick={() => onEditContact(contact)}
            className="flex items-center gap-2 bg-white hover:bg-slate-50 text-dark px-5 py-2.5 rounded-xl font-bold border border-slate-200 transition-all"
          >
            <Edit3 size={18} />
            <span>Edit</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Contact Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 bg-slate-50/30">
              <h3 className="font-bold text-dark">Contact Information</h3>
            </div>
            <div className="grid grid-cols-2">
              <div className="p-6 border-r border-b border-slate-50 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</p>
                <p className="text-primary font-medium">{contact.email}</p>
              </div>
              <div className="p-6 border-b border-slate-50 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone</p>
                <p className="text-dark font-medium">{contact.phone}</p>
              </div>
              <div className="p-6 border-r border-slate-50 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Account</p>
                <Link to="#" className="text-primary font-bold hover:underline">{contact.account}</Link>
              </div>
              <div className="p-6 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
                <span className={`flex items-center gap-1.5 text-xs font-bold ${contact.status === 'Active' ? 'text-emerald-600' : 'text-slate-500'}`}>
                  <span className="text-[10px]">●</span> {contact.status}
                </span>
              </div>
            </div>
            <div className="p-6 border-t border-slate-50 space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Address</p>
              <p className="text-dark text-sm leading-relaxed font-medium">
                280 Park Avenue, Suite 1200, New York, NY 10017
              </p>
            </div>
            <div className="p-6 border-t border-slate-50 space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Notes</p>
              <p className="text-dark text-sm leading-relaxed font-medium">
                Key decision-maker for enterprise contracts. Prefers communication via email. Very responsive Mon-Wed.
              </p>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 flex items-center justify-between bg-slate-50/30">
              <h3 className="font-bold text-dark text-lg">Activity Timeline</h3>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{contactActivities.length} activities</span>
            </div>
            <div className="divide-y divide-slate-50">
              {contactActivities.length > 0 ? (
                contactActivities.map((activity, index) => (
                  <div key={activity.id} className="p-6 flex gap-6 hover:bg-slate-50/30 transition-colors group">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <div className="w-2.5 h-2.5 bg-primary rounded-full ring-4 ring-indigo-50"></div>
                      </div>
                      {index !== contactActivities.length - 1 && (
                        <div className="absolute top-10 left-1/2 w-px h-[calc(100%+24px)] bg-slate-100 -translate-x-1/2"></div>
                      )}
                    </div>
                    <div className="space-y-1 pt-1.5">
                      <h4 className="font-bold text-dark leading-tight">{activity.title}</h4>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <span>{activity.date}</span>
                        <span>•</span>
                        <span>{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-slate-400 font-medium">
                  No activities logged yet.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contact Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-dark">Activities</span>
                <span className="font-bold text-dark">{contactActivities.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-dark text-slate-500">Last activity</span>
                <span className="text-sm font-medium text-slate-400">{contactActivities[0]?.time || 'None'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-dark text-slate-500">Created</span>
                <span className="text-sm font-medium text-slate-400">Jan 20, 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;
