import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const ActivityModal = ({ isOpen, onClose, onSave, contactName, contacts = [], initialData }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    type: 'Call',
    description: '',
    linkedContact: contactName,
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
      if (initialData) {
        setFormData({
          type: initialData.type || 'Call',
          description: initialData.title || '',
          linkedContact: initialData.contactName || contactName,
          date: initialData.date ? new Date(initialData.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
        });
      } else {
        setFormData({
          type: 'Call',
          description: '',
          linkedContact: contactName,
          date: new Date().toISOString().split('T')[0]
        });
      }
    } else {
      setTimeout(() => setIsVisible(false), 300);
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, contactName, initialData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!formData.description) {
      alert('Description is required');
      return;
    }
    
    onSave({
      id: initialData?.id || Date.now(),
      title: formData.description,
      type: formData.type,
      date: new Date(formData.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: initialData?.time || 'Just now',
      contactId: initialData?.contactId || contacts.find(c => c.name === formData.linkedContact)?.id
    });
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
          <h3 className="text-xl font-bold text-dark">{initialData ? 'Edit Activity' : 'Log Activity'}</h3>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-dark transition-colors rounded-lg hover:bg-slate-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">Activity Type</label>
              <select 
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none font-medium text-dark"
              >
                <option value="Call">Call</option>
                <option value="Email">Email</option>
                <option value="Meeting">Meeting</option>
                <option value="Note">Note</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">Date</label>
              <input 
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium text-dark"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">
                Description <span className="text-primary">*</span>
              </label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={6}
                placeholder="What happened? e.g. Follow-up call with client..."
                className="w-full px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none font-medium text-dark"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-dark mb-1.5">Linked Contact</label>
              <select 
                name="linkedContact"
                value={formData.linkedContact}
                onChange={handleInputChange}
                disabled={!!initialData}
                className="w-full px-4 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none font-medium text-dark disabled:opacity-50"
              >
                {contacts.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-3">
          <button 
            onClick={handleSubmit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 active:scale-[0.98]"
          >
            {initialData ? 'Update Activity' : 'Save Activity'}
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

export default ActivityModal;
