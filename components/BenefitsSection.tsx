
import React from 'react';
import { BENEFITS } from '../constants';

const BenefitsSection: React.FC = () => {
  return (
    <section id="benefits" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-red-600 tracking-wide uppercase">核心价值与临床功效</h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            从大脑到全身的科学守护
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            作为极少数能穿透血脑屏障(BBB)和血视网膜屏障(BRB)的营养素，虾青素为神经系统提供了稀缺的保护力。
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col h-full group">
              {/* 红色圆盘容器 */}
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white mb-6 text-2xl shadow-lg transform transition group-hover:scale-110">
                {benefit.icon === 'woman-line' ? (
                  /* 女性简笔画 SVG */
                  <svg 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    className="w-10 h-10"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a5 5 0 1 0 5 5 5 5 0 0 0-5-5zM4 22v-1c0-4 3-7 8-7s8 3 8 7v1" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c-2.5 0-4.5-1.5-4.5-3.5S9.5 5 12 5s4.5 1.5 4.5 3.5S14.5 12 12 12z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 10l2 1M8 10l-2 1" />
                  </svg>
                ) : (
                  <i className={`fas ${benefit.icon}`}></i>
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-red-500 font-medium mb-4">{benefit.description}</p>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">{benefit.details}</p>
              {benefit.citation && (
                <div className="mt-auto pt-4 border-t border-gray-50">
                  <span className="text-[10px] text-gray-400 italic">文献参考: {benefit.citation}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
