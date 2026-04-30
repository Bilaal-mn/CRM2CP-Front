import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';

const Contacts = ({ contacts, onNewContact }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = contacts.filter(contact => 
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.account.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-dark">Contacts</h1>
            <span className="px-2 py-0.5 bg-slate-100 text-muted text-sm font-bold rounded-full">
              389
            </span>
          </div>
          <p className="text-muted text-sm">Manage and organize your business contacts</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-dark hover:bg-slate-50 transition-colors">
            <Search size={16} />
            <span>Search</span>
          </button>
          <button 
            onClick={onNewContact}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
          >
            <span>+ New Contact</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4 text-[11px] font-bold text-muted uppercase tracking-wider w-[25%]">Full Name</th>
                <th className="px-6 py-4 text-[11px] font-bold text-muted uppercase tracking-wider w-[20%]">Email</th>
                <th className="px-6 py-4 text-[11px] font-bold text-muted uppercase tracking-wider w-[15%]">Phone</th>
                <th className="px-6 py-4 text-[11px] font-bold text-muted uppercase tracking-wider w-[20%]">Accounts</th>
                <th className="px-6 py-4 text-[11px] font-bold text-muted uppercase tracking-wider w-[10%]">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold text-muted uppercase tracking-wider w-[10%]">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredContacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${contact.color || 'bg-primary'} flex items-center justify-center text-[11px] font-bold text-white`}>
                        {getInitials(contact.name)}
                      </div>
                      <Link to={`/contacts/${contact.id}`} className="font-bold text-primary text-sm cursor-pointer hover:underline">
                        {contact.name}
                      </Link>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <a href={`mailto:${contact.email}`} className="text-slate-500 text-sm hover:underline font-medium">
                      {contact.email}
                    </a>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-dark font-medium text-sm">
                      {contact.phone}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[11px] font-bold">
                      <span className="text-[8px]">•</span>
                      {contact.account}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      contact.status === 'Active' 
                        ? 'bg-emerald-50 text-emerald-600' 
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {contact.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-400 text-xs font-medium">
                      {contact.created}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-white">
          <div className="text-xs text-slate-400">
            Showing <span className="text-dark font-semibold">1-8</span> of <span className="text-dark font-semibold">142</span> accounts
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1 text-muted hover:text-dark border border-slate-200 rounded transition-colors">
              <ChevronLeft size={16} />
            </button>
            <button className="px-2.5 py-1 bg-primary text-white text-xs font-bold rounded">1</button>
            <button className="px-2.5 py-1 text-slate-400 hover:bg-slate-50 text-xs font-bold rounded border border-slate-200">2</button>
            <button className="px-2.5 py-1 text-slate-400 hover:bg-slate-50 text-xs font-bold rounded border border-slate-200">3</button>
            <span className="px-1 text-slate-300">...</span>
            <button className="px-2.5 py-1 text-slate-400 hover:bg-slate-50 text-xs font-bold rounded border border-slate-200">18</button>
            <button className="p-1 text-muted hover:text-dark border border-slate-200 rounded transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
