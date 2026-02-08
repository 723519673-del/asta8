
import React from 'react';
import AntioxidantChart from './AntioxidantChart';

const ScienceSection: React.FC = () => {
  return (
    <section id="science" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">科学数据中的卓越表现</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              虾青素独特的长链结构允许它跨越双层细胞膜，一端结合细胞膜外部，另一端延伸至内部。这种跨膜定位赋予了它卓越的结构稳定性。
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">1</div>
                <div>
                  <h4 className="font-bold text-gray-900">雨生红球藻</h4>
                  <p className="text-gray-500">虾青素的最佳自然来源。微藻在恶劣环境下会分泌大量虾青素以保护其DNA不被氧化。</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">2</div>
                <div>
                  <h4 className="font-bold text-gray-900">生物利用度</h4>
                  <p className="text-gray-500">与膳食脂肪共同摄入可显著提高吸收率。作为脂溶性营养素，它是细胞健康的天然盟友。</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 lg:mt-0">
            <AntioxidantChart />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceSection;
