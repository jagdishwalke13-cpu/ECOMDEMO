import React from 'react';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { ShieldCheck, RefreshCw, HelpCircle } from 'lucide-react';

export default function ReturnPolicy() {
  const sections: LegalSection[] = [
    {
      id: "guarantee-window",
      title: "1. Hassle-Free 15-Day Return",
      content: (
        <div className="space-y-4">
          <p>
            At Aria, we want you to love your heritage weaves. If a designer kurti, suit set, or saree does not match your silhouette expectations, we provide a **15-Day Return Window** from the actual delivery timestamp recorded by our carrier partner.
          </p>
          <div className="flex gap-4 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 items-start">
            <ShieldCheck className="text-emerald-600 shrink-0 mt-0.5" size={18} />
            <div>
              <span className="block text-xs font-bold text-emerald-800 uppercase">Damaged Elements Covered</span>
              <span className="block text-[11px] text-gray-500 mt-0.5">If the product contains visual rips, staining during transit, or incorrect loom patterns, we pick it up immediately. Returns are 100% free with no deductions.</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "item-condition",
      title: "2. Acceptable Physical Conditions",
      content: (
        <div className="space-y-4">
          <p>
            Because we curate limited artisan lot collections, we request that garments comply with standard returned material guidelines:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs">
            <li>The garment must be **unwashed, unused, and unworn**, fully free of scents, deodorants, or makeup cosmetic transfer.</li>
            <li>All **price tags, authenticity handloom weave vouchers, and brand seals** must remain attached to the garment.</li>
            <li>The apparel must be placed in its original protective cardboard sleeve packaging.</li>
          </ul>
          <p className="text-yellow-600 bg-yellow-500/5 px-3 py-2 border border-yellow-500/15 rounded-xl font-bold uppercase text-[9px] inline-block">
            ⚠ Warning: Custom tailored or customized length outfits cannot be returned or exchanged.
          </p>
        </div>
      )
    },
    {
      id: "refund-timeline",
      title: "3. Refund Pathways & Bank Credits",
      content: (
        <div className="space-y-3">
          <p>
            Once a parcel arrives back at our Bengaluru Central Quality Assurance depot, we verify its pristine condition and initiate the digital refund pipeline:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
            <div className="p-4 border border-slate-50 rounded-xl bg-slate-50/50">
              <span className="block text-primary font-bold uppercase mb-1">Prepaid Purchases</span>
              <p className="text-gray-450 leading-relaxed">System refunds are credited directly back into your original payment route (Netbanking, Credit Cards, UPI). Expect 5 to 7 bank days.</p>
            </div>
            <div className="p-4 border border-slate-50 rounded-xl bg-slate-50/50">
              <span className="block text-primary font-bold uppercase mb-1">Cash on Delivery (COD)</span>
              <p className="text-gray-450 leading-relaxed">Refunded as direct Store Credit or processed via NEFT Bank Transfer. You will be requested to input secure IFSC coordinates in your support ticket.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "step-by-step",
      title: "4. Step-By-Step Return Logs Process",
      content: (
        <div className="space-y-4">
          <p>
            Ready to log an exchange or refund? Follow this simple procedure:
          </p>
          <div className="relative border-l-2 border-slate-100 pl-6 space-y-6">
            <div className="relative">
              <span className="absolute -left-9 top-0 bg-primary text-white font-mono text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center">1</span>
              <p className="font-bold text-dark text-xs uppercase">Initiate Return File</p>
              <p className="text-xs text-gray-500 mt-1">Visit your 'Account' panel, click 'My Orders', select the eligible items, and click 'Request Return'.</p>
            </div>
            <div className="relative">
              <span className="absolute -left-9 top-0 bg-primary text-white font-mono text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center">2</span>
              <p className="font-bold text-dark text-xs uppercase">Quality Pickup</p>
              <p className="text-xs text-gray-500 mt-1">Our shipping partners (Delhivery/Blue Dart) will reach your location inside 2-4 business days for inspection and parcel collection.</p>
            </div>
            <div className="relative">
              <span className="absolute -left-9 top-0 bg-primary text-white font-mono text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center">3</span>
              <p className="font-bold text-dark text-xs uppercase">Refund Confirmation</p>
              <p className="text-xs text-gray-500 mt-1">The package enters our QA depot. Within 24 hours of passing inspections, a refund SMS verification will dispatch to you.</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <LegalLayout
      title="Return & Refund Policy"
      lastUpdated="May 25, 2026"
      description="Enjoy absolute confidence in your bespoke purchases with our transparent, audited return guides."
      sections={sections}
    />
  );
}
