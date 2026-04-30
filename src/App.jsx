import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Auth from './pages/Auth';
import Accounts from './pages/Accounts';
import AccountDetail from './pages/AccountDetail';
import Contacts from './pages/Contacts';
import ContactDetail from './pages/ContactDetail';
import Activities from './pages/Activities';
import ActivityDetail from './pages/ActivityDetail';
import Profile from './pages/Profile';
import AccountModal from './components/accounts/AccountModal';
import ContactModal from './components/contacts/ContactModal';
import ActivityModal from './components/contacts/ActivityModal';
import { Activity, Users, UserCircle } from 'lucide-react';

const Dashboard = ({ onNewAccount }) => {
  const stats = [
    { label: 'Total Accounts', value: '142', change: '+12 this month', icon: Users, color: 'text-primary', path: '/accounts' },
    { label: 'Total Contacts', value: '389', change: '+28 this month', icon: UserCircle, color: 'text-active', path: '/contacts' },
    { label: 'Total Activities', value: '1,204', change: '+64 this month', icon: Activity, color: 'text-indigo-400', path: '/activities' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Link 
            key={index} 
            to={stat.path}
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-surface ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-bold text-active bg-emerald-50 px-2 py-1 rounded-full">
                {stat.change}
              </span>
            </div>
            <p className="text-sm font-medium text-muted">{stat.label}</p>
            <h3 className="text-3xl font-bold text-dark mt-1">{stat.value}</h3>
          </Link>
        ))}
      </div>

      {/* Content Placeholder */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 min-h-[400px] flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-4">
          <Activity size={32} className="text-muted" />
        </div>
        <h3 className="text-xl font-bold text-dark">Welcome to your Dashboard</h3>
        <p className="text-muted max-w-sm mt-2 mb-6">
          This is where your CRM activities and overview will appear. Start by managing your accounts or viewing recent activities.
        </p>
        <button 
          onClick={onNewAccount}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
        >
          <span>+ Create Your First Account</span>
        </button>
      </div>
    </div>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [activeContact, setActiveContact] = useState(null);

  const [accounts, setAccounts] = useState([
    { id: 1, name: 'Apex Financial Group', status: 'Active', lastActivity: '2 hours ago', industry: 'Finance', logo: 'AF', email: 'billing@apexfin.com', phone: '+1 212 555 0101', website: 'apexfine.com', description: 'Full-service financial advisory firm' },
    { id: 2, name: 'Blue Horizon Tech', status: 'Active', lastActivity: '1 day ago', industry: 'Technology', logo: 'BH' },
    { id: 3, name: 'Cloud Nine Systems', status: 'Inactive', lastActivity: '3 days ago', industry: 'Software', logo: 'C9' },
    { id: 4, name: 'Delta Dynamics', status: 'Active', lastActivity: '5 hours ago', industry: 'Manufacturing', logo: 'DD' },
    { id: 5, name: 'Evergreen Logistics', status: 'Active', lastActivity: '4 days ago', industry: 'Logistics', logo: 'EL' },
  ]);

  const [contacts, setContacts] = useState([
    { id: 1, name: 'Sarah Chen', email: 's.chen@apexfin.com', account: 'Apex Financial Group', phone: '+1 212 555 0101', status: 'Active', created: 'Jan 15, 2025', color: 'bg-indigo-500' },
    { id: 2, name: 'Marcus Hill', email: 'm.hill@greenline.io', account: 'Greenline Healthcare', phone: '+1 415 555 0192', status: 'Active', created: 'Jan 15, 2025', color: 'bg-emerald-500' },
    { id: 3, name: 'Priya Nair', email: 'p.nair@northwood.law', account: 'Northwood Legal', phone: '+1 617 555 0234', status: 'Inactive', created: 'Jan 15, 2025', color: 'bg-fuchsia-500' },
    { id: 4, name: 'Tom Buckley', email: 't.buckely@ironclad.com', account: 'Ironclad Manufacturing', phone: '+1 312 555 0876', status: 'Active', created: 'Jan 15, 2025', color: 'bg-amber-500' },
    { id: 5, name: 'Layla Ortiz', email: 'l.ortiz@skylinere.co', account: 'Skyline Real Estate', phone: '+1 702 555 0431', status: 'Active', created: 'Jan 15, 2025', color: 'bg-sky-500' },
    { id: 6, name: 'Nina Patel', email: 'n.patel@meridian.dev', account: 'Coastal Insurance Partners', phone: '+1 512 555 0657', status: 'Inactive', created: 'Jan 15, 2025', color: 'bg-rose-500' },
    { id: 7, name: 'James Park', email: 'j.park@coastalins.com', account: 'Vantage Publishing', phone: '+1 305 555 0228', status: 'Active', created: 'Jan 15, 2025', color: 'bg-slate-600' },
    { id: 8, name: 'Nasro Boulhya', email: 'b.nasro@vantagepub.com', account: 'Viro Soulotions', phone: '+1 718 555 0340', status: 'Active', created: 'Jan 15, 2025', color: 'bg-indigo-900' },
  ]);

  const [activities, setActivities] = useState([
    { id: 1, type: 'Call', title: 'Follow-up call scheduled after product demo', date: 'Mar 21, 2026', time: '2 hours ago', contactId: 1 },
    { id: 2, type: 'Call', title: 'Onboarding meeting completed successfully', date: 'Mar 15, 2026', time: '1 week ago', contactId: 1 },
  ]);

  const handleSaveAccount = (accountData) => {
    if (editingAccount) {
      setAccounts(prev => prev.map(a => a.id === editingAccount.id ? { ...a, ...accountData } : a));
    } else {
      setAccounts(prev => [{ ...accountData, id: Date.now(), logo: accountData.name[0].toUpperCase() }, ...prev]);
    }
    setEditingAccount(null);
  };

  const handleSaveContact = (contactData) => {
    if (editingContact) {
      setContacts(prev => prev.map(c => c.id === editingContact.id ? { ...c, ...contactData } : c));
    } else {
      setContacts(prev => [{ ...contactData, id: Date.now(), created: 'Just now', color: 'bg-indigo-500' }, ...prev]);
    }
    setEditingContact(null);
  };

  const handleSaveActivity = (activityData) => {
    if (editingActivity) {
      setActivities(prev => prev.map(a => a.id === editingActivity.id ? { ...a, ...activityData } : a));
    } else {
      setActivities(prev => [{ ...activityData, id: Date.now() }, ...prev]);
    }
    setEditingActivity(null);
  };

  const openAccountModal = (account = null) => {
    setEditingAccount(account);
    setIsAccountModalOpen(true);
  };
  const closeAccountModal = () => {
    setIsAccountModalOpen(false);
    setEditingAccount(null);
  };

  const openContactModal = (contact = null) => {
    setEditingContact(contact);
    setIsContactModalOpen(true);
  };
  const closeContactModal = () => {
    setIsContactModalOpen(false);
    setEditingContact(null);
  };

  const openActivityModal = (activityOrContact) => {
    if (activityOrContact?.contactId || activityOrContact?.type) {
      setEditingActivity(activityOrContact);
      setActiveContact(contacts.find(c => c.id === activityOrContact.contactId));
    } else {
      setEditingActivity(null);
      setActiveContact(activityOrContact);
    }
    setIsActivityModalOpen(true);
  };
  const closeActivityModal = () => {
    setIsActivityModalOpen(false);
    setEditingActivity(null);
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Auth setAuth={setIsAuthenticated} />} />
        <Route 
          path="/*" 
          element={
            isAuthenticated ? (
              <Layout onNewAccount={() => openAccountModal()}>
                <Routes>
                  <Route path="/" element={<Dashboard onNewAccount={() => openAccountModal()} />} />
                  <Route path="/accounts" element={<Accounts accounts={accounts} onNewAccount={() => openAccountModal()} />} />
                  <Route path="/accounts/:id" element={<AccountDetail accounts={accounts} activities={activities} onEditAccount={openAccountModal} />} />
                  <Route path="/contacts" element={<Contacts contacts={contacts} onNewContact={() => openContactModal()} />} />
                  <Route path="/activities" element={<Activities activities={activities} contacts={contacts} />} />
                  <Route path="/activities/:id" element={<ActivityDetail activities={activities} contacts={contacts} onEditActivity={openActivityModal} />} />
                  <Route path="/profile" element={<Profile accounts={accounts} activities={activities} contacts={contacts} />} />
                  <Route path="/contacts/:id" element={
                    <ContactDetail 
                      contacts={contacts} 
                      activities={activities} 
                      onAddActivity={openActivityModal} 
                      onEditContact={openContactModal}
                    />
                  } />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
      </Routes>

      {isAuthenticated && (
        <>
          <AccountModal 
            isOpen={isAccountModalOpen} 
            onClose={closeAccountModal} 
            onSave={handleSaveAccount}
            initialData={editingAccount}
          />
          <ContactModal 
            isOpen={isContactModalOpen} 
            onClose={closeContactModal} 
            onSave={handleSaveContact}
            accounts={accounts}
            initialData={editingContact}
          />
          <ActivityModal 
            isOpen={isActivityModalOpen} 
            onClose={closeActivityModal} 
            onSave={handleSaveActivity}
            contactName={activeContact?.name}
            contacts={contacts}
            initialData={editingActivity}
          />
        </>
      )}
    </Router>
  );
}

export default App;
