import React from 'react';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { Truck, MapPin, Sparkles, Shield, AlertTriangle } from 'lucide-react';

export default function ShippingPolicy() {
  const sections: LegalSection[] = [
    {
      id: "delivery-timelines",
      title: "1. Dispatch & Delivery Timelines",
      content: (
        <div className="space-y-4">
          <p>
            At Aria, we strive to deliver your hand-finished luxury styles swiftly and and securely. Once our logistics depot processes your cart coordinates:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
            <div className="p-4 border border-slate-50 rounded-xl bg-slate-50/50">
              <span className="block text-primary font-bold uppercase mb-1">Tier 1 Metro Hubs</span>
              <p className="text-gray-450 leading-relaxed font-normal">Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Kolkata. Delivery inside <strong>2 to 4 Business Days</strong>.</p>
            </div>
            <div className="p-4 border border-slate-50 rounded-xl bg-slate-50/50">
              <span className="block text-primary font-bold uppercase mb-1">Rest of India</span>
              <p className="text-gray-450 leading-relaxed font-normal">State Capitals & Tier 2/3 locations. Delivery inside <strong>3 to 6 Business Days</strong>.</p>
            </div>
            <div className="p-4 border border-slate-50 rounded-xl bg-slate-50/50">
              <span className="block text-primary font-bold uppercase mb-1">Limited Weaver Edits</span>
              <p className="text-gray-450 leading-relaxed font-normal">Sourcing direct from remote village handloom weaver hubs can occasionally add <strong>2 to 3 days</strong> of final finishing weave processing prior to dispatch.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "logistics-partners",
      title: "2. Premium Shipping Partners",
      content: (
        <div className="space-y-4">
          <p>
            We manage our supply chain with continuous carrier tracking. Aria partners exclusively with trusted premium domestic shipping agencies:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Blue Dart Apex:</strong> Default choice for express air parcels.</li>
            <li><strong>Delhivery Premium:</strong> Comprehensive coverage of over 18,500 postal pin codes.</li>
            <li><strong>FedEx Priority:</strong> Direct service for ultra-premium bridal garments and global orders.</li>
          </ul>
          <p>
            Once a shipping label is generated, a unique tracking key is dispatched automatically via SMS and Email, allowing you to monitor live locations.
          </p>
        </div>
      )
    },
    {
      id: "cod-rules",
      title: "3. Cash On Delivery (COD) Coverage",
      content: (
        <div className="space-y-4">
          <p>
            To provide flexibility for consumers across physical regions, Cash on Delivery is supported under clean rules:
          </p>
          <div className="p-4 border border-secondary/20 rounded-2xl bg-secondary/5 text-xs text-primary font-semibold">
            <span className="block uppercase font-bold text-dark tracking-wide mb-1.5 font-serif">COD Financial Caps</span>
            <ul className="space-y-1.5 font-normal text-gray-400">
              <li>• COD service is active for values between <strong>₹499</strong> and <strong>₹25,000</strong>.</li>
              <li>• A standard processing surcharge of <strong>₹49</strong> is applied on all Cash on Delivery transactions to cover local cash transit risks.</li>
              <li>• Courier executives are instructed to hand over parcels ONLY after physical cash collection or dynamic UPI QR scanning is completed.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "delays-remotes",
      title: "4. Unexpected Interruptions & Remotes",
      content: (
        <div className="space-y-4">
          <p>
            Aria strives to honor every delivery ETA. However, specific events can delay logistics slightly:
          </p>
          <div className="flex gap-4 p-4 bg-[#B33A3A]/5 border border-[#B33A3A]/10 rounded-xl items-start">
            <AlertTriangle className="text-[#B33A3A] shrink-0 mt-0.5" size={18} />
            <div>
              <span className="block text-xs font-bold text-[#B33A3A] uppercase font-mono">Uncontrollable Logistical Holds</span>
              <span className="block text-[11px] text-gray-550 leading-relaxed font-semibold mt-1">
                Monsoonal flooding in Himalayan/coastal reaches, local election lockups, or remote northeastern PIN code routes may occasionally delay transits. We contact affected patrons immediately with phone calls.
              </span>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <LegalLayout
      title="Shipping & Logistics Policy"
      lastUpdated="May 25, 2026"
      description="Understand standard delivery timelines, express logistics partners, and Cash on Delivery parameters."
      sections={sections}
    />
  );
}
