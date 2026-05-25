import React from 'react';
import LegalLayout, { LegalSection } from '../components/LegalLayout';

export default function TermsOfService() {
  const sections: LegalSection[] = [
    {
      id: "website-usage",
      title: "1. Client Use & Security Rules",
      content: (
        <div className="space-y-4">
          <p>
            Welcome to the digital portal of Aria Fashion (ariafashion.in). By exploring our designs, cataloging purchases, or accessing our support concierge services, you affirm compliance with these Terms of Service:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>You must be at least 18 years of age or accessing our website under the supervision of a parent/guardian.</li>
            <li>You are forbidden from injecting malicious files, scripts, scraping tools, or spamming trackers into our web infrastructure.</li>
            <li>Any account password or billing session key must be kept personal. Aria cannot be held liable for unauthorized access.</li>
          </ul>
        </div>
      )
    },
    {
      id: "pricing-gst",
      title: "2. Purchase, Pricing & GST Details",
      content: (
        <div className="space-y-4">
          <p>
            We curate elite handloom and designer weaves with clean mercantile billing:
          </p>
          <div className="space-y-2">
            <p><strong>Pricing Integrity:</strong> All prices displayed on our domain are denoted in Indian Rupees (INR) and are inclusive of Goods and Services Tax (GST) unless indicated otherwise.</p>
            <p><strong>Inventory Adjustments:</strong> Aria reserves the right to cancel or amend purchases due to accidental loom stock shortage or pricing file typos. In such cases, full refunds will be dispatched inside 48 hours.</p>
            <p><strong>Delivery Surcharges:</strong> Shipping fees or Cash on Delivery (COD) handling charges will be clearly presented during checkout before order commit.</p>
          </div>
        </div>
      )
    },
    {
      id: "intellectual-property",
      title: "3. Patent & Design Protections",
      content: (
        <div className="space-y-4">
          <p>
            Every asset hosted on ariafashion.in is protected under international and Indian intellectual property laws:
          </p>
          <p>
            The trademark **ARIA**, the signature floral emblem, our high-fidelity product photography, our bespoke fitting measurements standard, text structures, and the custom layouts of this website belong strictly to Aria Fashion.
          </p>
          <p className="border-l-4 border-secondary pl-4 py-1 italic font-semibold text-primary/95">
            "Unauthorized reproduction, duplication, copying, or digital curation of our designer kurti patterns or web code is strictly prohibited without explicit written consent."
          </p>
        </div>
      )
    },
    {
      id: "disputes-governing-law",
      title: "4. Disputes, Arbitration & Courts",
      content: (
        <div className="space-y-4">
          <p>
            We strive to resolve patron issues through rapid internal assistance, but legal boundaries are explicitly defined:
          </p>
          <p><strong>Governing Law:</strong> These terms of service, policies, and contracts are governed and interpreted in complete accordance with local laws of the Republic of India.</p>
          <p><strong>Jurisdiction:</strong> You agree that any legal claim or lawsuit arising directly or indirectly from Aria Fashion services will be subject exclusively to the territorial jurisdiction of the competent courts of **Bengaluru, Karnataka, India**.</p>
          <p><strong>Arbitration:</strong> Pre-suit disputes should first be registered with our Grievance Head for friendly mediation before recourse to litigation. Arbitration holds final binding power.</p>
        </div>
      )
    }
  ];

  return (
    <LegalLayout
      title="Terms of Service"
      lastUpdated="May 25, 2026"
      description="These clauses regulate your access to our online storefront, interactive interfaces, payment modules, and designs."
      sections={sections}
    />
  );
}
