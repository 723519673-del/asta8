
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ScienceSection from './components/ScienceSection';
import BenefitsSection from './components/BenefitsSection';
import ComparisonSection from './components/ComparisonSection';
import IterationSection from './components/IterationSection';
import ProductionSection from './components/ProductionSection';
import GeminiAssistant from './components/GeminiAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        
        {/* Intro Section */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">为什么专注雨生红球藻？</h2>
              <div className="w-20 h-1 bg-red-600 mx-auto mb-8 rounded-full"></div>
              <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
                雨生红球藻在极端环境下会启动防御机制，合成大量的天然<b>左旋虾青素</b>以保护其遗传物质。
                正是这种源自自然的极性分子，为人体提供了能够跨越物理屏障、深入细胞核心的保护力量。
              </p>
            </div>
          </div>
        </section>

        <ComparisonSection />
        <ProductionSection />
        <IterationSection />
        <BenefitsSection />
        <ScienceSection />
        
        {/* Interaction Section */}
        <GeminiAssistant />
      </main>
      <Footer />
    </div>
  );
};

export default App;
