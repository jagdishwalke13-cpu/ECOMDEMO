import React, { useState } from 'react';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { HelpCircle, Sparkles, Check } from 'lucide-react';

export default function SizeGuidePage() {
  const [activeCategory, setActiveCategory] = useState<'kurti' | 'dress' | 'bottom'>('kurti');

  const sections: LegalSection[] = [
    {
      id: "chart-categories",
      title: "1. Brand Size Charts (XS to 4XL)",
      content: (
        <div className="space-y-6">
          <p>
            Aria garments are designed with a custom fitting code calculated precisely for real Indian body silhouettes. Choose a category below to explore standard measurements in Inches:
          </p>

          {/* Interactive tabs */}
          <div className="flex bg-slate-100 p-1.5 rounded-xl gap-2 font-bold uppercase text-[9.5px]">
            <button
              onClick={() => setActiveCategory('kurti')}
              className={`flex-1 py-2.5 rounded-lg text-center transition-colors cursor-pointer ${
                activeCategory === 'kurti' ? 'bg-primary text-white shadow-sm' : 'text-gray-500 hover:text-primary'
              }`}
            >
              Kurtis & Ethnic Sets
            </button>
            <button
              onClick={() => setActiveCategory('dress')}
              className={`flex-1 py-2.5 rounded-lg text-center transition-colors cursor-pointer ${
                activeCategory === 'dress' ? 'bg-primary text-white shadow-sm' : 'text-gray-500 hover:text-primary'
              }`}
            >
              Western Outfits
            </button>
            <button
              onClick={() => setActiveCategory('bottom')}
              className={`flex-1 py-2.5 rounded-lg text-center transition-colors cursor-pointer ${
                activeCategory === 'bottom' ? 'bg-primary text-white shadow-sm' : 'text-gray-500 hover:text-primary'
              }`}
            >
              Salwars & Trousers
            </button>
          </div>

          {/* Sizing charts mapping */}
          <div className="overflow-x-auto border border-slate-100 rounded-xl">
            {activeCategory === 'kurti' && (
              <table className="w-full text-left text-xs text-slate-500 divide-y divide-slate-150 min-w-[500px]">
                <thead className="bg-slate-50 font-bold text-primary uppercase text-[8.5px]">
                  <tr>
                    <th className="p-3">Aria Size</th>
                    <th className="p-3">India standard</th>
                    <th className="p-3">Chest (Inches)</th>
                    <th className="p-3">Waist (Inches)</th>
                    <th className="p-3">Hips (Inches)</th>
                    <th className="p-3">Length (Inches)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 font-mono text-[11px]">
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">XS</td>
                    <td className="p-3 font-sans">34</td>
                    <td className="p-3 font-semibold text-dark">34"</td>
                    <td className="p-3">28"</td>
                    <td className="p-3">36"</td>
                    <td className="p-3">44"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">S</td>
                    <td className="p-3 font-sans">36</td>
                    <td className="p-3 font-semibold text-dark">36"</td>
                    <td className="p-3">30"</td>
                    <td className="p-3">38"</td>
                    <td className="p-3 font-semibold text-primary">44"</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">M</td>
                    <td className="p-3 font-sans">38</td>
                    <td className="p-3 font-semibold text-dark">38"</td>
                    <td className="p-3">32"</td>
                    <td className="p-3">40"</td>
                    <td className="p-3">45"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">L</td>
                    <td className="p-3 font-sans">40</td>
                    <td className="p-3 font-semibold text-dark">40"</td>
                    <td className="p-3">34"</td>
                    <td className="p-3">42"</td>
                    <td className="p-3 font-semibold text-primary">45"</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">XL</td>
                    <td className="p-3 font-sans">42</td>
                    <td className="p-3 font-semibold text-dark">42"</td>
                    <td className="p-3">36"</td>
                    <td className="p-3">44"</td>
                    <td className="p-3">46"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">XXL</td>
                    <td className="p-3 font-sans">44</td>
                    <td className="p-3 font-semibold text-dark">44"</td>
                    <td className="p-3 font-semibold text-primary">38"</td>
                    <td className="p-3">46"</td>
                    <td className="p-3">46"</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">3XL</td>
                    <td className="p-3 font-sans">46</td>
                    <td className="p-3 font-semibold text-dark">46"</td>
                    <td className="p-3">41"</td>
                    <td className="p-3">49"</td>
                    <td className="p-3">46"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">4XL</td>
                    <td className="p-3 font-sans">48</td>
                    <td className="p-3 font-semibold text-dark">48"</td>
                    <td className="p-3">44"</td>
                    <td className="p-3">52"</td>
                    <td className="p-3">46"</td>
                  </tr>
                </tbody>
              </table>
            )}

            {activeCategory === 'dress' && (
              <table className="w-full text-left text-xs text-slate-500 divide-y divide-slate-150 min-w-[500px]">
                <thead className="bg-slate-50 font-bold text-primary uppercase text-[8.5px]">
                  <tr>
                    <th className="p-3">Aria Size</th>
                    <th className="p-3">UK Standard</th>
                    <th className="p-3">Chest (Inches)</th>
                    <th className="p-3">Waist (Inches)</th>
                    <th className="p-3">Hips (Inches)</th>
                    <th className="p-3">Length (Inches)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 font-mono text-[11px]">
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">XS</td>
                    <td className="p-3 font-sans">UK 6</td>
                    <td className="p-3 font-semibold text-dark">32"</td>
                    <td className="p-3">26"</td>
                    <td className="p-3">35"</td>
                    <td className="p-3">37"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">S</td>
                    <td className="p-3 font-sans">UK 8</td>
                    <td className="p-3 font-semibold text-dark">34"</td>
                    <td className="p-3">28"</td>
                    <td className="p-3">37"</td>
                    <td className="p-3 font-semibold text-primary">38"</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">M</td>
                    <td className="p-3 font-sans">UK 10</td>
                    <td className="p-3 font-semibold text-dark">36"</td>
                    <td className="p-3">30"</td>
                    <td className="p-3">39"</td>
                    <td className="p-3">39"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">L</td>
                    <td className="p-3 font-sans">UK 12</td>
                    <td className="p-3 font-semibold text-dark">38"</td>
                    <td className="p-3 font-semibold text-primary">32"</td>
                    <td className="p-3">41"</td>
                    <td className="p-3">39"</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">XL</td>
                    <td className="p-3 font-sans">UK 14</td>
                    <td className="p-3 font-semibold text-dark">40"</td>
                    <td className="p-3">34"</td>
                    <td className="p-3">43"</td>
                    <td className="p-3">40"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">XXL</td>
                    <td className="p-3 font-sans">UK 16</td>
                    <td className="p-3 font-semibold text-dark">42"</td>
                    <td className="p-3">37"</td>
                    <td className="p-3 font-semibold text-primary">45"</td>
                    <td className="p-3">40"</td>
                  </tr>
                </tbody>
              </table>
            )}

            {activeCategory === 'bottom' && (
              <table className="w-full text-left text-xs text-slate-500 divide-y divide-slate-150 min-w-[500px]">
                <thead className="bg-slate-50 font-bold text-primary uppercase text-[8.5px]">
                  <tr>
                    <th className="p-3">Aria Size</th>
                    <th className="p-3 font-sans">Waist Range (Inches)</th>
                    <th className="p-3 font-sans">Hip Range (Inches)</th>
                    <th className="p-3 font-sans">Thigh Width (Inches)</th>
                    <th className="p-3 font-sans">Standard Outseam (Inches)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 font-mono text-[11px]">
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">XS</td>
                    <td className="p-3 font-semibold text-dark">24" - 26"</td>
                    <td className="p-3">34" - 36"</td>
                    <td className="p-3">21"</td>
                    <td className="p-3">38"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">S</td>
                    <td className="p-3 font-semibold text-dark">26" - 28"</td>
                    <td className="p-3">36" - 38"</td>
                    <td className="p-3">22"</td>
                    <td className="p-3 font-semibold text-primary">38"</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">M</td>
                    <td className="p-3 font-semibold text-dark">28" - 30"</td>
                    <td className="p-3">38" - 40"</td>
                    <td className="p-3">23"</td>
                    <td className="p-3">39"</td>
                  </tr>
                  <tr className="bg-[#FAF7F2]/40">
                    <td className="p-3 font-sans font-bold text-primary">L</td>
                    <td className="p-3 font-semibold text-dark">30" - 32"</td>
                    <td className="p-3 font-semibold text-primary">40" - 42"</td>
                    <td className="p-3">24.5"</td>
                    <td className="p-3">39"</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-sans font-bold text-primary">XL</td>
                    <td className="p-3 font-semibold text-dark">32" - 35"</td>
                    <td className="p-3">42" - 45"</td>
                    <td className="p-3">26"</td>
                    <td className="p-3">40"</td>
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        </div>
      )
    },
    {
      id: "how-to-measure",
      title: "2. How To Correctly Measure Yourself",
      content: (
        <div className="space-y-4">
          <p>
            For the most accurate fit, we recommend using a soft tailoring tape measure. Stand flat on your heels with your breathing natural and measure:
          </p>
          <div className="space-y-4 text-xs font-semibold">
            <div className="flex gap-4 items-start">
              <span className="w-5 h-5 rounded-full bg-secondary/10 text-secondary text-[10px] font-black flex items-center justify-center shrink-0">1</span>
              <div>
                <span className="text-[#9c7c3c] uppercase font-bold text-[10px]">The Bust Coord</span>
                <p className="text-gray-450 mt-0.5 font-normal">Measure horizontally around the fullest part of your bustline keeping the tape comfortably snug but uncompressed.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="w-5 h-5 rounded-full bg-secondary/10 text-secondary text-[10px] font-black flex items-center justify-center shrink-0">2</span>
              <div>
                <span className="text-[#9c7c3c] uppercase font-bold text-[10px]">The Waist Coord</span>
                <p className="text-gray-450 mt-0.5 font-normal">Measure around your natural waistline, typically about 1.5 inches above your belly button where your body naturally narrows.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="w-5 h-5 rounded-full bg-secondary/10 text-secondary text-[10px] font-black flex items-center justify-center shrink-0">3</span>
              <div>
                <span className="text-[#9c7c3c] uppercase font-bold text-[10px]">The Hips Coord</span>
                <p className="text-gray-450 mt-0.5 font-normal">Stand with your feet together and measure around the widest portion of your hips (around 8 inches below your natural waist).</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "sizing-tips",
      title: "3. Insider Fitting Pointers",
      content: (
        <div className="space-y-3">
          <p>
            Ethnic wear is meant to flow gracefully. Take these notes to choose:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>In-Between Sizes:</strong> If your chest measures 37" (between S and M), we highly recommend upgrading to Size M (38") for comfortable upper body movement.</li>
            <li><strong>Natural Cottons Shringage:</strong> Authentic handloom organic cottons can condense slightly (approx 2%) on the initial wash. Our weavers compensate for this inside standard cuts, so order your exact size.</li>
            <li><strong>Stretching fabric:</strong> Viscose blend kurtis provide a minor elastic give, while pure organza silk lacks give altogether. Keep this in mind during measurements!</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <LegalLayout
      title="Interactive Size Guide"
      lastUpdated="May 25, 2026"
      description="Calculate your precise fit across our diverse range of Kurtis, suit sets, western apparel, and bottoms."
      sections={sections}
    />
  );
}
