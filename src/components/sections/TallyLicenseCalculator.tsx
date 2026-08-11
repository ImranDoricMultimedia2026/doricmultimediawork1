import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface TallyLicenseCalculatorProps {
  onOpenQuoteModal: (serviceName?: string) => void;
}

export const TallyLicenseCalculator: React.FC<TallyLicenseCalculatorProps> = ({ onOpenQuoteModal }) => {
  const [edition, setEdition] = useState<'silver' | 'gold' | 'server'>('gold');
  const [cloudUsers, setCloudUsers] = useState<number>(3);
  const [customization, setCustomization] = useState<'none' | 'standard' | 'advanced'>('standard');
  const [amc, setAmc] = useState<boolean>(true);

  // Price calculations (Approximate INR)
  const basePrices = {
    silver: 22500, // TallyPrime Silver Perpetual
    gold: 67500,   // TallyPrime Gold Perpetual
    server: 270000 // Tally Server 9 Perpetual
  };

  const cloudPricePerUser = 3600; // Annual per user on Tier-4 Cloud
  const customizationPrices = {
    none: 0,
    standard: 15000, // Barcode, SMS, Custom Vouchers
    advanced: 45000  // Approval Workflows, Custom MIS, ERP Sync
  };
  const amcPrice = edition === 'server' ? 25000 : edition === 'gold' ? 12000 : 5400;

  const totalBasePrice = basePrices[edition];
  const cloudTotal = cloudUsers * cloudPricePerUser;
  const customTotal = customizationPrices[customization];
  const amcTotal = amc ? amcPrice : 0;
  const grandTotal = totalBasePrice + cloudTotal + customTotal + amcTotal;

  return (
    <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-2xl relative overflow-hidden my-12">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#9d3626]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#9d3626]/20 border border-[#9d3626]/40 text-[#9d3626] text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" /> Interactive 2026 Tally Estimator
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Estimate Your Tally Software & Cloud Investment
          </h2>
          <p className="text-stone-300 text-sm max-w-xl mx-auto">
            Select your preferred TallyPrime edition, cloud user seats, and customization needs to get an instant cost baseline.
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-stone-950/80 border border-stone-800 p-6 sm:p-8 rounded-2xl">
          {/* Left Inputs */}
          <div className="space-y-6">
            {/* 1. Tally License Edition */}
            <div>
              <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
                1. Select TallyPrime License Tier
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'silver', name: 'Silver', sub: '1 User LAN' },
                  { id: 'gold', name: 'Gold', sub: 'Multi-User LAN' },
                  { id: 'server', name: 'Server 9', sub: 'High Speed Enterprise' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setEdition(item.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      edition === item.id
                        ? 'bg-[#9d3626] border-[#9d3626] text-white shadow-md'
                        : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <div className="font-bold text-sm">{item.name}</div>
                    <div className="text-[10px] opacity-80">{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Tally on Cloud Users */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                  2. Tally on Cloud Remote Users ({cloudUsers} seats)
                </label>
                <span className="text-xs text-[#9d3626] font-semibold">₹{cloudUsers * cloudPricePerUser}/yr</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={cloudUsers}
                onChange={(e) => setCloudUsers(parseInt(e.target.value))}
                className="w-full accent-[#9d3626] bg-stone-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-stone-500 mt-1">
                <span>0 (Local LAN)</span>
                <span>5 Seats</span>
                <span>10 Seats</span>
                <span>20 Seats</span>
              </div>
            </div>

            {/* 3. Custom TDL Complexity */}
            <div>
              <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">
                3. Custom TDL & Invoice Customization
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'none', name: 'Standard', desc: 'Default Tally' },
                  { id: 'standard', name: 'Essential TDL', desc: 'Formats & Barcode' },
                  { id: 'advanced', name: 'Advanced TDL', desc: 'Workflows & MIS' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCustomization(item.id as any)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      customization === item.id
                        ? 'bg-[#9d3626] border-[#9d3626] text-white shadow-md'
                        : 'bg-stone-900 border-stone-800 text-stone-300 hover:border-stone-700'
                    }`}
                  >
                    <div className="font-bold text-xs">{item.name}</div>
                    <div className="text-[10px] opacity-75 truncate">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Priority AMC Support */}
            <div className="flex items-center justify-between p-3.5 bg-stone-900 border border-stone-800 rounded-xl">
              <div>
                <span className="text-xs font-bold text-white block">Include 1-Year Priority AMC Support</span>
                <span className="text-[11px] text-stone-400">Guaranteed sub-30 minute tech helpdesk SLA</span>
              </div>
              <input
                type="checkbox"
                checked={amc}
                onChange={(e) => setAmc(e.target.checked)}
                className="w-5 h-5 accent-[#9d3626] rounded cursor-pointer"
              />
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-stone-300 uppercase tracking-wider pb-2 border-b border-stone-800 flex items-center justify-between">
                <span>Investment Breakdown</span>
                <Sparkles className="w-4 h-4 text-[#9d3626]" />
              </h3>

              <div className="space-y-2 text-xs text-stone-300">
                <div className="flex justify-between">
                  <span>Tally {edition.toUpperCase()} License (Perpetual):</span>
                  <span className="font-mono font-semibold">₹{totalBasePrice.toLocaleString('en-IN')}</span>
                </div>

                {cloudUsers > 0 && (
                  <div className="flex justify-between">
                    <span>Tally on Cloud ({cloudUsers} Seats / Year):</span>
                    <span className="font-mono font-semibold">₹{cloudTotal.toLocaleString('en-IN')}</span>
                  </div>
                )}

                {customTotal > 0 && (
                  <div className="flex justify-between">
                    <span>Custom TDL Modules:</span>
                    <span className="font-mono font-semibold">₹{customTotal.toLocaleString('en-IN')}</span>
                  </div>
                )}

                {amcTotal > 0 && (
                  <div className="flex justify-between">
                    <span>1-Year Priority AMC:</span>
                    <span className="font-mono font-semibold">₹{amcTotal.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-stone-800">
                <div className="text-xs text-stone-400 uppercase tracking-wider">Estimated Total Investment</div>
                <div className="text-3xl font-black text-white font-mono mt-1 text-[#9d3626]">
                  ₹{grandTotal.toLocaleString('en-IN')}{' '}
                  <span className="text-xs text-stone-400 font-sans font-normal">+ 18% GST</span>
                </div>
              </div>

              <div className="p-3 bg-stone-950/80 rounded-xl border border-stone-800 text-[11px] text-stone-400 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <Check className="w-3.5 h-3.5" /> 100% Genuine Direct Tally Manufacturer Warranty
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-stone-400" /> Free Data Migration from Older Tally Releases
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenQuoteModal(`Tally ${edition.toUpperCase()} Estimate - ₹${grandTotal}`)}
              className="mt-6 w-full py-3.5 bg-[#9d3626] hover:bg-[#832b1d] text-white font-bold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              Request Official Written Quote <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
