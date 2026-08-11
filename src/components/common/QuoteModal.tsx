import React, { useState } from 'react';
import { X, CheckCircle, Send, Shield, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, defaultService = 'TallyPrime License' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    companyName: '',
    serviceCategory: defaultService,
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim() || formData.phone.length < 10) newErrors.phone = 'Valid 10-digit phone number required';
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Valid email address required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  const handleReset = () => {
    setStatus('idle');
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      companyName: '',
      serviceCategory: 'TallyPrime License',
      message: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-200">
        {/* Top Accent Header */}
        <div className="bg-stone-900 text-white p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#9d3626]/30 rounded-full blur-2xl pointer-events-none" />
          
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-stone-400 hover:text-white p-2 rounded-full hover:bg-stone-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9d3626]/20 border border-[#9d3626]/40 text-[#9d3626] text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Direct Tally Partner Desk
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">Request Official Consultation</h3>
          <p className="text-stone-300 text-sm mt-1">
            Get personalized quotation and expert technical advisory from Doric Multimedia engineers.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-stone-900">Inquiry Received Successfully!</h4>
              <p className="text-stone-600 text-sm mt-2 max-w-md mx-auto">
                Thank you, <strong>{formData.fullName}</strong>. A dedicated senior solution consultant from Doric Multimedia Kolkata will call you within 2 business hours.
              </p>
              <div className="mt-6 p-4 bg-stone-50 rounded-xl text-xs text-stone-500 border border-stone-200 text-left max-w-md mx-auto">
                <p className="font-semibold text-stone-700 mb-1">Direct Helpdesk Contacts:</p>
                <p>Phone: {COMPANY_INFO.phonePrimary} | Email: {COMPANY_INFO.emailSales}</p>
              </div>
              <button
                onClick={handleReset}
                className="mt-6 px-6 py-2.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-medium text-sm rounded-xl transition-all shadow-md"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. CA Rajesh Kumar"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.fullName ? 'border-red-500 focus:ring-red-200' : 'border-stone-300 focus:border-[#9d3626] focus:ring-[#9d3626]/20'
                    }`}
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +91 98301 23456"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-stone-300 focus:border-[#9d3626] focus:ring-[#9d3626]/20'
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all ${
                      errors.email ? 'border-red-500 focus:ring-red-200' : 'border-stone-300 focus:border-[#9d3626] focus:ring-[#9d3626]/20'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Eastern Enterprises"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#9d3626] focus:ring-2 focus:ring-[#9d3626]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Required Tally Solution
                </label>
                <select
                  value={formData.serviceCategory}
                  onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#9d3626] focus:ring-2 focus:ring-[#9d3626]/20 bg-white"
                >
                  <option value="TallyPrime License">TallyPrime Silver / Gold License</option>
                  <option value="Tally Server 9">Tally Server 9 High Speed Setup</option>
                  <option value="Custom TDL Development">Custom TDL Module Development</option>
                  <option value="Tally Capital Loan">Tally Capital Business Financing</option>
                  <option value="Tally Academy Training">Tally Academy Student / Staff Course</option>
                  <option value="Tally on Cloud">Tally on Cloud Remote Hosting</option>
                  <option value="AMC & Tech Support">Annual Maintenance Contract (AMC)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Business Requirements / Message
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your current software setup or specific customization requirements..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#9d3626] focus:ring-2 focus:ring-[#9d3626]/20"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-stone-500">
                  <Shield className="w-3.5 h-3.5 text-emerald-600" />
                  Your data is protected under NDA & Privacy Policy
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-medium text-sm rounded-xl shadow-md transition-all disabled:opacity-50"
                >
                  {status === 'submitting' ? (
                    <>Processing...</>
                  ) : (
                    <>
                      Submit Request <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
