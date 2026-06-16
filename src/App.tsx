/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {StrictMode} from 'react';
import Hero from './components/Hero';
import Problem from './components/Problem';
import FamousRecipes from './components/FamousRecipes';
import Emotional from './components/Emotional';
import Solution from './components/Solution';
import Benefits from './components/Benefits';
import Author from './components/Author';
import Bonuses from './components/Bonuses';
import Pricing from './components/Pricing';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';

export default function App() {
  return (
    <div className="font-sans antialiased text-brand-text bg-brand-cream overflow-x-hidden selection:bg-brand-gold/30 selection:text-brand-green">
      <Hero />
      <FamousRecipes />
      <Problem />
      <Emotional />
      <Solution />
      <Benefits />
      <Author />
      <Bonuses />
      <Pricing />
      <Guarantee />
      <FAQ />
      <FinalCTA />
      
      {/* Simple Footer */}
      <footer className="bg-brand-green text-center py-8 border-t border-white/10">
        <p className="text-white/60 text-sm">
          © {new Date().getFullYear()} دليل الوصفات العربية التقليدية. جميع الحقوق محفوظة.
        </p>
      </footer>
    </div>
  );
}
