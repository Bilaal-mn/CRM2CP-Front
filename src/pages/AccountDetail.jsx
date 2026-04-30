import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Edit3, 
  ChevronRight,
} from 'lucide-react';

const AccountDetail = ({ accounts, activities, onEditAccount }) => {
  const { id } = useParams();
  
  // Find the account
  const account = accounts.find(a => a.id === parseInt(id));

  // For demo purposes, we'll use some mock counts
  const stats = {
    contacts: 3,
    activities: 7,
    lastActivity: '2 hrs ago'
  };

  if (!account) return <div className="p-8">Account not found</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm">
        <Link to="/accounts" className="text-slate-400 hover:text-dark transition-colors">Account</Link>
        <ChevronRight size={14} className="text-slate-300" />
        <span className="font-bold text-dark">{account.name}</span>
      </nav>

      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-indigo-50 flex items-center justify-center text-2xl font-bold text-primary shadow-xl shadow-indigo-100/50">
            {account.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-bold text-dark tracking-tight">{account.name}</h1>
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-bold text-sm">{account.industry}</span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                <span className="text-[10px]">●</span> {account.status}
              </span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => onEditAccount(account)}
          className="flex items-center gap-2 bg-white hover:bg-slate-50 text-dark px-5 py-2.5 rounded-xl font-bold border border-slate-200 transition-all shadow-sm"
        >
          <Edit3 size={18} />
          <span>Edit Account</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Account Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 bg-slate-50/30">
              <h3 className="font-bold text-dark">Account Information</h3>
            </div>
            <div className="grid grid-cols-2">
              <div className="p-6 border-r border-b border-slate-50 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</p>
                <p className="text-primary font-medium">billing@apexfin.com</p>
              </div>
              <div className="p-6 border-b border-slate-50 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone</p>
                <p className="text-dark font-medium">+1 212 555 0101</p>
              </div>
              <div className="p-6 border-r border-slate-50 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Website</p>
                <p className="text-primary font-medium font-bold hover:underline cursor-pointer">apexfine.com</p>
              </div>
              <div className="p-6 space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Industry</p>
                <p className="text-dark font-medium">{account.industry}</p>
              </div>
            </div>
            <div className="p-6 border-t border-slate-50 space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</p>
              <p className="text-dark text-sm leading-relaxed font-medium">
                Full-service financial advisory firm specialwing in coroporate wealth management , M&A advisory , and insituttional investement products across North America
              </p>
            </div>
            <div className="p-6 border-t border-slate-50 grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Created</p>
                <p className="text-dark text-sm font-bold">January 15, 2025</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600">
                  <span className="text-[8px]">●</span> {account.status}
                </span>
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 flex items-center justify-between border-b border-slate-50">
              <h3 className="font-bold text-dark">Activity Timeline</h3>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">4 activities</span>
            </div>
            <div className="divide-y divide-slate-50">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="p-6 flex gap-6 hover:bg-slate-50/30 transition-colors group">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-white border border-indigo-100 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <div className="w-2.5 h-2.5 bg-primary rounded-full ring-4 ring-indigo-50"></div>
                    </div>
                  </div>
                  <div className="space-y-1 pt-1.5 flex-1">
                    <h4 className="font-bold text-dark leading-tight">Follow-up call scheduled after product demo</h4>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                      <span>Mar 21, 2026</span>
                      <span>•</span>
                      <span>2 hours ago</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Summary Card */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-4">Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-500">Contacts</span>
                <span className="font-bold text-dark">{stats.contacts}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-500">Activities</span>
                <span className="font-bold text-dark">{stats.activities}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-500">Last Activity</span>
                <span className="text-sm font-medium text-slate-300">{stats.lastActivity}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountDetail;
