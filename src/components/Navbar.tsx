import React from 'react';

export const NAV = [
  ['sec-1', '一、專業留守'], ['sec-2', '二、行前資訊包'], ['sec-3', '三、衛星回報'], ['sec-4', '四、延誤與異常'],
  ['sec-5', '五、誰決定報案'], ['sec-6', '六、啟動專業救援'], ['sec-7', '七、家屬與資訊'], ['sec-8', '八、事故後檢討'],
  ['checklists', '檢核表'], ['faq', 'FAQ'],
];

export const Navbar: React.FC = () => (
  <header className="sticky top-0 z-40 bg-[#0C100E]/95 backdrop-blur-md border-b border-[#1F2B24]">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="https://amazon-hike.com/" className="text-lg font-bold tracking-tight text-[#E6E4DE] hover:text-[#34D399] transition-colors whitespace-nowrap font-serif">亞馬遜國家山岳協會</a>
      <nav aria-label="頁內導覽" className="hidden xl:flex items-center gap-3 text-xs font-medium text-[#9CA3AF]">
        {NAV.map(([id, t]) => <a key={id} href={`#${id}`} className="hover:text-[#F3F1EC] py-1">{t}</a>)}
      </nav>
    </div>
    <nav aria-label="行動版頁內導覽" className="xl:hidden flex items-center gap-4 px-4 py-2 overflow-x-auto text-xs font-medium text-[#9CA3AF] border-t border-[#1F2B24]">
      {NAV.map(([id, t]) => <a key={id} href={`#${id}`} className="whitespace-nowrap hover:text-[#F3F1EC]">{t}</a>)}
    </nav>
  </header>
);
