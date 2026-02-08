
import React from 'react';
import { CULTIVATION_METHODS, EXTRACTION_METHODS } from '../constants';

const ProductionSection: React.FC = () => {
  return (
    <section id="production" className="py-24 bg-white relative overflow-hidden">
      {/* 背景装饰图形 */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-green-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-base font-semibold text-red-600 tracking-wide uppercase mb-2">匠心工艺 · 源头溯源</h2>
          <p className="text-4xl font-extrabold text-gray-900 tracking-tight">从微藻培育到分子提取</p>
          <div className="w-16 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="space-y-24">
          {/* 1. Cultivation Methods */}
          <div>
            <div className="flex flex-col items-center mb-12">
              <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-4 shadow-inner border border-green-100/50">
                <i className="fas fa-seedling text-2xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 text-center">1. 培育方式对比</h3>
              <p className="mt-2 text-gray-500 text-sm">环境控制越精密，微藻合成的虾青素纯度越高</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {CULTIVATION_METHODS.map((method, i) => (
                <div 
                  key={i} 
                  className={`relative group p-8 rounded-[2rem] border transition-all duration-500 ${
                    method.isPremium 
                      ? 'border-green-200 bg-gradient-to-b from-green-50/50 to-white shadow-xl hover:shadow-green-100/50 ring-1 ring-green-100' 
                      : 'border-gray-100 bg-white hover:border-gray-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h4 className={`text-xl font-bold ${method.isPremium ? 'text-green-800' : 'text-gray-900'}`}>{method.title}</h4>
                    {method.isPremium && (
                      <span className="flex items-center gap-1.5 bg-green-600 text-white text-[10px] px-3 py-1 rounded-full font-bold shadow-lg shadow-green-200 uppercase tracking-tighter">
                        <i className="fas fa-crown"></i> 行业巅峰
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-8 text-sm">{method.description}</p>
                  
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">核心特征</p>
                    <ul className="grid grid-cols-1 gap-3">
                      {method.features.map((f, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                          <span className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                            method.isPremium ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                          }`}>
                            <i className={`fas ${method.isPremium ? 'fa-check' : 'fa-circle'}`}></i>
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {method.isPremium && (
                    <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-green-500/5 rounded-full blur-2xl group-hover:bg-green-500/10 transition-colors"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 2. Extraction Techniques */}
          <div>
            <div className="flex flex-col items-center mb-12">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4 shadow-inner border border-blue-100/50">
                <i className="fas fa-flask-vial text-2xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 text-center">2. 提取技术对比</h3>
              <p className="mt-2 text-gray-500 text-sm">物理提取技术是避开化学溶剂残留的关键</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {EXTRACTION_METHODS.map((method, i) => (
                <div 
                  key={i} 
                  className={`relative group p-8 rounded-[2rem] border transition-all duration-500 ${
                    method.isPremium 
                      ? 'border-blue-200 bg-gradient-to-b from-blue-50/50 to-white shadow-xl hover:shadow-blue-100/50 ring-1 ring-blue-100' 
                      : 'border-gray-100 bg-white hover:border-gray-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h4 className={`text-xl font-bold ${method.isPremium ? 'text-blue-800' : 'text-gray-900'}`}>{method.title}</h4>
                    {method.isPremium && (
                      <span className="flex items-center gap-1.5 bg-blue-600 text-white text-[10px] px-3 py-1 rounded-full font-bold shadow-lg shadow-blue-200 uppercase tracking-tighter">
                        <i className="fas fa-medal"></i> 纯净安全
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-8 text-sm">{method.description}</p>
                  
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">核心优势</p>
                    <ul className="grid grid-cols-1 gap-3">
                      {method.features.map((f, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                          <span className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                            method.isPremium ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
                          }`}>
                            <i className={`fas ${method.isPremium ? 'fa-check' : 'fa-circle'}`}></i>
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* 底部科学结论 */}
        <div className="mt-20 p-1 bg-gradient-to-r from-green-100 via-transparent to-blue-100 rounded-[2.5rem]">
          <div className="bg-white px-10 py-12 rounded-[2.4rem] text-center border border-gray-100">
            <h4 className="text-xl font-bold text-gray-900 mb-4">科学选购总结</h4>
            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
              为了确保摄入最高质量的虾青素，我们建议选择采用<b>【封闭式光生物反应器】</b>培育，且使用<b>【超临界 CO2 萃取】</b>技术的雨生红球藻产品。
              这种组合最大程度地避开了重金属、藻毒素以及化学溶剂残留，是目前人类营养补剂的最优工业路径。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductionSection;
