import React from 'react';
import { Rule } from './ui';

export const Hero: React.FC = () => (
  <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#1F2B24] bg-[#0C100E]">
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      <nav aria-label="麵包屑" className="mb-6 text-xs text-[#8E9B93]">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><a href="https://amazon-hike.com/" className="hover:text-[#E6E4DE]">首頁</a></li>
          <li aria-hidden="true" className="text-[#364A3E]">›</li>
          <li><a href="https://amazon-hike.com/intro" className="hover:text-[#E6E4DE]">登山入門教學</a></li>
          <li aria-hidden="true" className="text-[#364A3E]">›</li>
          <li aria-current="page" className="text-[#34D399]">留守人不是等消息的人</li>
        </ol>
      </nav>
      <div className="text-xs sm:text-sm font-medium text-[#34D399] mb-4 tracking-wider">登山安全宣導｜高山領隊實務</div>
      <p className="text-xs text-[#8E9B93] mb-4">作者：亞馬遜國家山岳協會（高山領隊實務）｜最後更新：2026-12-12</p>
      <div className="space-y-3 mb-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-[#F3F1EC] leading-tight">留守人不是等消息的人</h1>
        <p className="text-xl sm:text-2xl font-serif text-[#E09443] font-medium">固定專業留守、衛星回報與救援啟動判斷</p>
      </div>
      <div className="space-y-5 font-serif text-[#E6E4DE] leading-relaxed text-base sm:text-lg">
        <Rule>
          核心決策規則：隊員走不動、原因不明，不管是真的或是假的走不動，皆以高山症論定，立即啟動專業救援。不猜、不等。
        </Rule>
        <p>
          這是高山領隊的實際帶隊經驗，不是從別處抄來的整理。作者的做法與教訓如下：
        </p>
        <ul className="space-y-2 pl-6 list-disc text-[#F3F1EC]">
          <li>留守人是固定的專業留守人。</li>
          <li>領隊攜帶衛星通訊設備，定時回報；有狀況時隨時回報；抵達營地時也回報。</li>
          <li>曾遇過領隊認為要報案、留守人認為不用的情況。</li>
          <li>近期一起山難死亡案例中，領隊、留守人與消防單位三方都曾誤判。</li>
          <li>結論是，不管隊員是真的或是假的走不動，原因不明皆以高山症論定，立即啟動專業救援。</li>
        </ul>
        <p>
          三方都誤判，表示問題不在某一個人，是判斷標準有漏洞。所以新標準把「猜」拿掉。案例細節不在此公開，本文只保留這個事實與結論。
        </p>
        <p><strong className="text-[#F3F1EC]">報案與救援是兩回事。</strong>報案是領隊與留守人的責任：第一時間把座標、人數、症狀等資訊交給專業單位，並留下報案紀錄。要不要出動、用空中或地面方式、出動多少，是救援單位依現場條件做的專業判斷，責任也在他們。常見的擔心是「報了被拒絕」或「網路輿論」，這是把兩件事混在一起。另外，保險理賠依保單條款，常要求報案證明，且報案時間須在保險期間內，延後報案可能影響理賠。</p>
        <p className="text-[#E09443] font-bold">核心觀點：安全感不等於安全。留守不是留下電話求安心，是山下真的有人能判斷、能啟動救援。</p>
      </div>
    </div>
  </section>
);
