import React, { useState } from 'react';
import { PageHero } from '../components/layout/PageHero';
import { COMPANY_INFO } from '../data/companyData';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ShieldCheck, MessageSquare } from 'lucide-react';

interface ContactPageProps {
  onOpenQuoteModal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenQuoteModal }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    companyName: '',
    serviceCategory: 'TallyPrime License',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errs.phone = 'Valid phone number required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email address required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1200);
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Doric Multimedia Kolkata team, I would like to inquire about Tally solutions.')}`;

  return (
    <div>
      <PageHero
        title="Contact Doric Multimedia Salt Lake Sector V Desk"
        subtitle="Get in touch with certified Tally software engineers and finance consultants in Kolkata for software licensing, custom TDL, Tally on Cloud, and AMC support."
        badge="Direct Contact"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-20 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Salt Lake Sector V Campus</span>
                <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
                  Visit Our Kolkata Solution Center
                </h2>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Our certified technical team is available Monday through Saturday for in-person software demonstrations, custom TDL specification reviews, and Tally Academy admissions.
                </p>
              </div>

              <div className="space-y-6 text-sm text-stone-700">
                <div className="flex items-start gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
                  <div className="w-10 h-10 rounded-xl bg-[#9d3626]/10 text-[#9d3626] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">Head Office Address</h4>
                    <p className="text-stone-600 text-xs mt-0.5">
                      {COMPANY_INFO.address.building}, {COMPANY_INFO.address.street}, {COMPANY_INFO.address.city} - {COMPANY_INFO.address.pincode}, {COMPANY_INFO.address.state}, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
                  <div className="w-10 h-10 rounded-xl bg-[#9d3626]/10 text-[#9d3626] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">Phone Numbers</h4>
                    <p className="text-stone-600 text-xs mt-0.5">
                      Primary: <a href={`tel:${COMPANY_INFO.phonePrimary}`} className="text-[#9d3626] font-semibold">{COMPANY_INFO.phonePrimary}</a><br />
                      Landline: {COMPANY_INFO.phoneSecondary}<br />
                      Toll Free: {COMPANY_INFO.phoneTollFree}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
                  <div className="w-10 h-10 rounded-xl bg-[#9d3626]/10 text-[#9d3626] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">Email Desks</h4>
                    <p className="text-stone-600 text-xs mt-0.5">
                      General: {COMPANY_INFO.emailPrimary}<br />
                      Sales: {COMPANY_INFO.emailSales}<br />
                      Technical Support: {COMPANY_INFO.emailSupport}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
                  <div className="w-10 h-10 rounded-xl bg-[#9d3626]/10 text-[#9d3626] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">Office Working Hours</h4>
                    <p className="text-stone-600 text-xs mt-0.5">
                      Monday to Saturday: 9:30 AM to 7:00 PM IST<br />
                      Sunday: Closed (Emergency Cloud SLA active)
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Box */}
              <div className="p-6 bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">Need Instant WhatsApp Chat?</h4>
                  <p className="text-stone-600 text-xs">Connect directly with a Kolkata Tally consultant</p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 shrink-0"
                >
                  <MessageSquare className="w-4 h-4 fill-current" /> Chat Now
                </a>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-10 border border-stone-800 shadow-2xl space-y-6">
                <div className="space-y-1 border-b border-stone-800 pb-4">
                  <span className="text-xs font-bold text-[#9d3626] uppercase tracking-wider">Direct Inquiry Form</span>
                  <h3 className="text-2xl font-bold text-white">Send Us a Direct Message</h3>
                  <p className="text-stone-400 text-xs">Our response team will reach out within 2 business hours.</p>
                </div>

                {status === 'success' ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h4 className="text-2xl font-bold text-white">Message Delivered Successfully!</h4>
                    <p className="text-stone-300 text-sm max-w-md mx-auto">
                      Thank you, <strong>{formData.fullName}</strong>. A senior solution consultant from Doric Multimedia Salt Lake Sector V desk will get in touch with you shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-4 px-6 py-2.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold text-xs rounded-xl transition-all"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-300 uppercase mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. CA Rajesh Mukherjee"
                          className={`w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border text-sm text-white focus:outline-none focus:ring-2 transition-all ${
                            errors.fullName ? 'border-red-500' : 'border-stone-800 focus:border-[#9d3626]'
                          }`}
                        />
                        {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-300 uppercase mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +91 98301 23456"
                          className={`w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border text-sm text-white focus:outline-none focus:ring-2 transition-all ${
                            errors.phone ? 'border-red-500' : 'border-stone-800 focus:border-[#9d3626]'
                          }`}
                        />
                        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-300 uppercase mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className={`w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border text-sm text-white focus:outline-none focus:ring-2 transition-all ${
                            errors.email ? 'border-red-500' : 'border-stone-800 focus:border-[#9d3626]'
                          }`}
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-300 uppercase mb-1">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="e.g. Eastern Steel Works"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-white focus:outline-none focus:border-[#9d3626]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 uppercase mb-1">
                        Service Category
                      </label>
                      <select
                        value={formData.serviceCategory}
                        onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-white focus:outline-none focus:border-[#9d3626]"
                      >
                        <option value="TallyPrime License">TallyPrime Silver / Gold Licensing</option>
                        <option value="Tally Server 9">Tally Server 9 Enterprise Setup</option>
                        <option value="Custom TDL">Custom TDL Module Development</option>
                        <option value="Tally Capital">Tally Capital Business Loan</option>
                        <option value="Tally Course">Tally Academy Student / Staff Course</option>
                        <option value="Tally on Cloud">Tally on Cloud Remote Hosting</option>
                        <option value="AMC Support">Annual Maintenance Contract (AMC)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-300 uppercase mb-1">
                        Your Requirement Details
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please mention your current Tally release, number of users, or specific customization needs..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-sm text-white focus:outline-none focus:border-[#9d3626]"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-3.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      {status === 'submitting' ? 'Sending Message...' : <><Send className="w-4 h-4" /> Send Direct Inquiry</>}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Google Maps Embed Section */}
          <div className="space-y-4 pt-8 border-t border-stone-200">
            <h3 className="text-xl font-bold text-stone-900">Map & Directions</h3>
            <div className="w-full h-80 rounded-2xl overflow-hidden border border-stone-200 shadow-md">
              <iframe
                title="Doric Multimedia Salt Lake Sector V Office Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.123!2d88.4312!3d22.5726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JDIxLjMiTiA4OMKwMjUnNTIuMyJF!5e0!3m2!1sen!2sin!4v1620000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
