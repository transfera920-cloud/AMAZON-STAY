import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Body } from './components/Body';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import {SummaryField} from './components/UpgradeSections';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0C100E] text-[#E6E4DE] selection:bg-[#1E3B2E] selection:text-[#A7F3D0]">
      <Navbar />
      <main>
        <Hero />
        <Body />
        <Faq />
      </main>
      <SummaryField /><Footer />
    </div>
  );
}
