
import React from 'react';
import { ISOMER_COMPARISON } from '../constants';

const ComparisonSection: React.FC = () => {
  return (
    <section id="comparison" className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            并非所有虾青素都是平等的
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            天然来源与人工合成在分子结构、吸收效率和安全性上存在巨大鸿沟。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ISOMER_COMPARISON.map((item, idx) => (
            <div key={idx} className={`relative flex flex-col p-8 rounded-2xl border transition-all duration-300 ${
              item.tag === '推荐' 
                ? 'bg-red-50 border-red-200 shadow-lg scale-105 z-10' 
                : 'bg-white border-gray-100 shadow-sm'
            }`}>
              {item.tag === '推荐' && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  最优选择
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">{item.source}</h3>
                <span className={`inline-block mt-2 px-3 py-1 rounded text-xs font-bold uppercase ${
                  item.tag === '推荐' ? 'bg-red-200 text-red-700' : 
                  item.tag === '一般' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {item.tag}
                </span>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-500 text-sm">旋光异构体</span>
                  <span className="font-semibold text-gray-800 text-sm">{item.structure}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-500 text-sm">吸收效率</span>
                  <span className="font-semibold text-gray-800 text-sm">{item.absorption}</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-500 text-sm">抗氧化效力</span>
                  <span className="font-semibold text-gray-800 text-sm">{item.bioactivity}</span>
                </div>
              </div>

              <p className="text-sm text-gray-600 italic leading-relaxed">
                {item.recommendation}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-gray-50 p-6 rounded-xl border border-gray-200">
          <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
            <i className="fas fa-info-circle text-red-500"></i>
            为什么手性和结构如此重要？
          </h4>
          <p className="text-sm text-gray-600">
            天然虾青素为 3S,3'S 结构，这种手性结构能完美嵌入人体细胞膜的脂质双分子层。合成虾青素是多种异构体的混合物，不仅生物活性低，且无法像天然分子那样稳定地在细胞膜中排列，导致其清除自由基的能力大幅下降。
          </p>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
