import React from 'react';

export const L = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-[#34D399] underline underline-offset-4 hover:text-[#A7F3D0]">{children}</a>
);

export const Sec = ({ id, title, alt, children }: { id: string; title: string; alt?: boolean; children: React.ReactNode }) => (
  <section id={id} className={`py-12 sm:py-16 border-b border-[#1F2B24] ${alt ? 'bg-[#0F1412]' : 'bg-[#0C100E]'}`}>
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#F3F1EC] tracking-tight mb-8">{title}</h2>
      <div className="space-y-5 text-base sm:text-lg font-serif text-[#CDC8BD] leading-relaxed">{children}</div>
    </div>
  </section>
);

export const Card = ({ title, tone = 'g', children }: { title: string; tone?: 'g' | 'o'; children: React.ReactNode }) => (
  <div className="p-5 sm:p-6 bg-[#131A17] rounded-lg border border-[#1F2B24]">
    <h3 className={`text-lg font-serif font-bold mb-3 ${tone === 'o' ? 'text-[#E09443]' : 'text-[#34D399]'}`}>{title}</h3>
    <div className="text-base text-[#CDC8BD] leading-relaxed space-y-2">{children}</div>
  </div>
);

export const Rule = ({ children }: { children: React.ReactNode }) => (
  <div className="border-l-4 border-[#E09443] pl-5 py-3 bg-[#1A1712] rounded-r-md font-serif text-[#F3F1EC] font-bold leading-relaxed">{children}</div>
);

export const Tbl = ({ head, rows, caption }: { head: string[]; rows: React.ReactNode[][]; caption?: string }) => (
  <div className="bg-[#131A17] rounded-lg border border-[#1F2B24] overflow-hidden">
    {caption && <div className="px-5 py-3 bg-[#18221E] border-b border-[#1F2B24] text-sm sm:text-base font-bold text-[#F3F1EC]">{caption}</div>}
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm font-serif min-w-[560px]">
        <thead><tr className="bg-[#101614] border-b border-[#1F2B24] text-[#8E9B93]">{head.map((h) => <th key={h} className="p-3 font-medium">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-[#1F2B24]">
          {rows.map((r, i) => <tr key={i} className="align-top">{r.map((c, j) => <td key={j} className={`p-3 ${j === 0 ? 'text-[#34D399] font-medium' : ''}`}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  </div>
);

export const Ul = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="space-y-2 pl-6 list-disc text-[#F3F1EC]">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
);

export const Check = ({ items }: { items: string[] }) => (
  <ul className="space-y-2 text-[#F3F1EC]">{items.map((t) => <li key={t} className="flex gap-3"><span aria-hidden="true" className="text-[#34D399]">☐</span><span>{t}</span></li>)}</ul>
);
