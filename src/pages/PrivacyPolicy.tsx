import React from 'react';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { Eye, Shield, Globe, Award, Database } from 'lucide-react';

export default function PrivacyPolicy() {
  const sections: LegalSection[] = [
    {
      id: "data-collection",
      title: "1. What Information We Catalog",
      content: (
        <div className="space-y-4">
          <p>
            At Aria Fashion (ariafashion.in), we process your identity coordinates with rigorous security protocols. When you visit our domain, create an account log, or register an order, we collect essential metrics:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Identity Data:</strong> Legal Name, Delivery Destination Address, Contact Numbers, and Email Addresses.</li>
            <li><strong>Financial Coordinates:</strong> Credit/Debit Card parameters processed directly via secure PCI-DSS level 1 gateways (Razorpay/PayU). We never store raw CVVs or Pin numbers on our servers.</li>
            <li><strong>Technical Analytics:</strong> IP Address coordinates, device metadata headers, browser types, and navigation activity timestamps.</li>
          </ul>
          <p className="bg-slate-50 p-3.5 border border-slate-100 rounded-xl leading-relaxed italic">
            "Your structural details are solely used to ensure standard, safe delivery of our handloom sarees and designer kurtis, keeping transparency complete."
          </p>
        </div>
      )
    },
    {
      id: "information-utilization",
      title: "2. How Your Logs Are Utilized",
      content: (
        <div className="space-y-4">
          <p>
            Aria utilizes your collected identity packets for standard purposes matching customer happiness:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border border-slate-50 rounded-xl">
              <span className="block font-bold text-primary text-xs uppercase mb-1">Dispatch Logistics</span>
              <p className="text-[11px] text-gray-400">Coordination with express courier agencies (e.g. Delhivery, Blue Dart, FedEx) to ship your packages.</p>
            </div>
            <div className="p-4 border border-slate-50 rounded-xl">
              <span className="block font-bold text-primary text-xs uppercase mb-1">Tailored Recommends</span>
              <p className="text-[11px] text-gray-400">Recommending appropriate sizes, drape tips, and festive couture offerings that align with your geography.</p>
            </div>
          </div>
          <p>
            We adhere strictly to the Indian Information Technology Act (2000) and the Digital Personal Data Protection (DPDP) Act (2023) protocols. Aria never leases, sells, or monetizes client files with any marketing broker.
          </p>
        </div>
      )
    },
    {
      id: "cookies-pixels",
      title: "3. Cookie Rules & Session Tracking",
      content: (
        <div className="space-y-3">
          <p>
            We employ standard cookies, web beacons, and persistent browser memory caches to elevate user navigation:
          </p>
          <table className="w-full text-left text-xs border border-slate-100 rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-primary font-bold uppercase text-[9px]">
                <th className="p-3">Cookie Category</th>
                <th className="p-3">Function Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <tr>
                <td className="p-3 font-bold text-primary">Essential Cache</td>
                <td className="p-3 text-gray-500">Maintains your active Bag items, logged-in profile key, and checkout safety coordinates.</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-primary">Aura Customizers</td>
                <td className="p-3 text-gray-500">Saves your preferred size profiles, previous searches, and festive filters.</td>
              </tr>
              </tbody>
          </table>
          <p>
            You can modify your browser coordinates to disable cookie alerts, but please note this might disrupt standard cart addition operations.
          </p>
        </div>
      )
    },
    {
      id: "third-party-agencies",
      title: "4. Third-Party Disclosures",
      content: (
        <div className="space-y-3">
          <p>
            We collaborate only with vetted third-party services that maintain secure credentials equivalent to ours:
          </p>
          <ul className="list-decimal pl-5 space-y-2">
            <li><strong>Courier Hubs:</strong> Delhivery Direct, Blue Dart, and FedEx.</li>
            <li><strong>Mailing engines:</strong> Mailchimp and Twilio handles promotional and tracking notifications with automatic opt-out.</li>
            <li><strong>Legitimate Audits:</strong> Sharing of files when mandated by Government agencies under specific legal directives from official Indian Law courts.</li>
          </ul>
        </div>
      )
    },
    {
      id: "client-rights-grievance",
      title: "5. Your Legal Rights & Redressal",
      content: (
        <div className="space-y-4">
          <p>
            Under the Digital Personal Data Protection guidelines, you have unambiguous rights:
          </p>
          <div className="space-y-2 text-xs">
            <p><strong>✓ Access & Rectification:</strong> You can download or amend any recorded personal files directly in your Account dashboard.</p>
            <p><strong>✓ Erasure ('Right to be Forgotten'):</strong> You can prompt our database administrators to wipe your credentials forever by emailing support.</p>
          </div>
          <div className="mt-4 p-4 bg-[#4A1060]/5 rounded-xl border border-[#4A1060]/10 text-xs">
            <span className="block font-bold text-primary uppercase mb-1">Grievance Protection Officer Details</span>
            <p className="text-gray-500">Contact: Mr. Sandeep Saxena (Grievance Head)</p>
            <p className="text-gray-400 font-mono mt-0.5">Corporate Address: Aria Fashion Creative, MG Road, Bengaluru, 560001</p>
            <p className="text-gray-400 font-mono">Mail: grievance@ariafashion.in</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="May 25, 2026"
      description="We catalog and defend your personal files matching global data standards and the DPDP Act of India."
      sections={sections}
    />
  );
}
