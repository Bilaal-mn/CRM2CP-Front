import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const ContactModal = ({ isOpen, onClose, onSave, accounts = [], initialData }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    role: '',
    account: '',
    address: ''
  });

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
      if (initialData) {
        setFormData(initialData);
      } else {
        setFormData({
          name: '',
          phone: '',
          email: '',
          role: '',
          account: '',
          address: ''
        });
      }
    } else {
      setTimeout(() => setIsVisible(false), 300);
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, initialData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    onSave(formData);
    onClose();
  };

  if (!isOpen && !isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end overflow-hidden">
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-dark/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`} 
        onClick={onClose}
      />

      {/* Sidebar Content */}
      <div 
        className={`relative w-full max-w-md bg-white h-full shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-dark">{initialData ? 'Edit Contact' : 'New Contact'}</h3>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-dark transition-colors rounded-lg hover:bg-slate-50"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">
                Contact Name <span className="text-primary">*</span>
              </label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. Sarah Chen"
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-dark"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">Phone Number</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 234 567 890"
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-dark"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">
                Email <span className="text-primary">*</span>
              </label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="sarah.chen@company.com"
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-dark"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">Role / Job Title</label>
              <input 
                type="text" 
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                placeholder="e.g. CTO"
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-dark"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">Associated Account</label>
              <select 
                name="account"
                value={formData.account}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none font-medium text-dark"
              >
                <option value="">Select an account</option>
                {accounts.map(account => (
                  <option key={account.id} value={account.name}>{account.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">Address</label>
              <textarea 
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows={3}
                placeholder="Street address, City, State, ZIP"
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none font-medium text-dark"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-3">
          <button 
            onClick={handleSubmit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 active:scale-[0.98]"
          >
            {initialData ? 'Update Contact' : 'Save Contact'}
          </button>
          <button 
            onClick={onClose}
            className="w-full bg-white hover:bg-slate-100 text-dark py-3.5 rounded-xl font-semibold border border-slate-200 transition-all active:scale-[0.98]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
