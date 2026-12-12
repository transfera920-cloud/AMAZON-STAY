import React from 'react';
import faq from '../faq.json';

export const Faq: React.FC = () => (
  <section id="faq" className="py-12 sm:py-16 bg-[#0F1412]">
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#F3F1EC] mb-8">常見問題 FAQ</h2>
      <div className="space-y-4">
        {(faq as string[][]).map(([q, a]) => (
          <div key={q} className="p-5 bg-[#131A17] rounded-lg border border-[#1F2B24]">
            <h3 className="text-lg font-serif font-bold text-[#34D399] mb-2">{q}</h3>
            <p className="text-base font-serif text-[#CDC8BD] leading-relaxed">{a}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 p-8 rounded-xl bg-[#131A17] border border-[#1F2B24] text-center font-serif">
        <p className="text-xl sm:text-2xl font-bold text-[#F3F1EC] leading-relaxed">山上的人負責前進，<br />山下的人負責守護。</p>
        <div className="w-10 h-0.5 bg-[#E09443] mx-auto my-4" />
        <p className="text-[#CDC8BD]">留守制度不是留下電話求安心，是山下真的有人能判斷、能啟動救援。</p>
        <p className="pt-6 mt-6 border-t border-[#1F2B24] text-sm text-[#8E9B93]">— 亞馬遜國家山岳協會 登山安全宣導</p>
      </div>
    </div>
  </section>
);
