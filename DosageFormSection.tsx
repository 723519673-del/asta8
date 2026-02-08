
import React from 'react';
import { DOSAGE_FORMS } from '../constants';

const DosageFormSection: React.FC = () => {
  return (
    <section id="dosage" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">主流剂型选择</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            由于虾青素是脂溶性的且极易氧化，剂型的选择直接决定了你摄入的是“黄金”还是“废物”。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DOSAGE_FORMS.map((form, idx) => (
            <div key={idx} className={`bg-white rounded-3xl p-8 border transition-all duration-300 flex flex-col ${
              form.rating === 5 ? 'ring-2 ring-red-600 shadow-xl scale-105' : 'border-gray-100 shadow-sm'
            }`}>
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-bold text-gray-900">{form.name}</h3>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className={`fas fa-star text-xs ${i < form.rating ? '' : 'text-gray-200'}`}></i>
                  ))}
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <i className="fas fa-bolt"></i>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">吸收率</p>
                    <p className="text-sm font-semibold text-gray-800">{form.absorption}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                    <i className="fas fa-shield-halved"></i>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">稳定性</p>
                    <p className="text-sm font-semibold text-gray-800">{form.stability}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-100">
                <div className="flex gap-2">
                  <i className="fas fa-plus-circle text-green-500 mt-1"></i>
                  <p className="text-xs text-gray-600"><b>优势：</b>{form.pros}</p>
                </div>
                <div className="flex gap-2">
                  <i className="fas fa-minus-circle text-red-500 mt-1"></i>
                  <p className="text-xs text-gray-600"><b>劣势：</b>{form.cons}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-gray-400">
          <p className="flex items-center justify-center gap-2">
            <i className="fas fa-lightbulb text-yellow-500"></i>
            专家建议：首选含有<b>卵磷脂</b>或<b>健康植物油</b>介质的软胶囊，吸收率可提升 200% 以上。
          </p>
        </div>
      </div>
    </section>
  );
};

export default DosageFormSection;
