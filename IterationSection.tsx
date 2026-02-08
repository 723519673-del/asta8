
import React from 'react';
import { PRODUCT_ITERATIONS } from '../constants';

const IterationSection: React.FC = () => {
  // 处理图片加载失败的 Fallback 逻辑
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, generation: string) => {
    const target = e.target as HTMLImageElement;
    if (generation === 'ASTA 1.0') {
      target.src = "https://images.unsplash.com/photo-1544070078-a212eda27b49?q=80&w=800&auto=format&fit=crop";
    } else if (generation === 'ASTA 2.0') {
      target.src = "https://images.unsplash.com/photo-1581009146145-b5ef03a94e78?q=80&w=800&auto=format&fit=crop";
    } else {
      target.src = "https://images.unsplash.com/photo-1471864190281-a93a307246de?q=80&w=800&auto=format&fit=crop";
    }
  };

  return (
    <section id="iteration" className="py-24 bg-white relative overflow-hidden">
      {/* 辅助背景装饰 */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-red-50/20 skew-x-12 translate-x-1/2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter mb-8 leading-none">
            革命性的<span className="text-red-600">迭代</span>
          </h2>
          <div className="h-2 w-32 bg-red-600 mx-auto rounded-full mb-8"></div>
          <p className="text-2xl text-gray-500 max-w-4xl mx-auto font-light leading-relaxed">
            从最初的雨生红球藻粉，到如今的纳米包埋技术，每一次跨越都让虾青素的吸收率实现了质的飞跃。
          </p>
        </div>

        <div className="space-y-32">
          {PRODUCT_ITERATIONS.map((item, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24 group`}>
              
              {/* 图像容器 */}
              <div className="w-full lg:w-1/2 relative">
                {/* 装饰层 */}
                <div className={`absolute -inset-4 rounded-[4rem] blur-3xl opacity-20 transition-opacity duration-700 ${
                  item.status === '巅峰' ? 'bg-red-500' : 'bg-orange-200'
                }`}></div>
                
                <div className={`relative aspect-[16/10] overflow-hidden rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-transform duration-700 group-hover:scale-[1.02] border-8 border-white bg-gray-100`}>
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    onError={(e) => handleImageError(e, item.generation)}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  {/* 文字标签覆盖层 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute top-6 left-6">
                    <div className="bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full shadow-lg border border-white/50">
                      <span className="text-red-600 font-black text-lg tracking-widest">{item.generation}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 信息展示区 */}
              <div className="w-full lg:w-1/2">
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-white shadow-2xl ${
                      item.status === '巅峰' ? 'bg-red-600 animate-pulse' : 'bg-gray-800'
                    }`}>
                      <i className={`fas ${item.icon} text-3xl`}></i>
                    </div>
                    <div>
                      <h3 className={`text-4xl md:text-5xl font-black ${item.status === '巅峰' ? 'text-red-600' : 'text-gray-900'}`}>
                        {item.name}
                      </h3>
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">状态: {item.status}</p>
                    </div>
                  </div>

                  <p className="text-2xl text-gray-600 font-light leading-relaxed">
                    {item.description}
                  </p>

                  {/* 核心指标对比 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
                    <div className="p-8 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:border-red-200 hover:bg-white transition-all shadow-sm">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-4">吸收率指标</span>
                      <div className="flex items-baseline gap-2">
                        <span className={`text-6xl font-black tracking-tighter ${item.status === '巅峰' ? 'text-red-600' : 'text-gray-900'}`}>
                          {item.absorptionRate}
                        </span>
                        <div className={`h-10 w-1.5 rounded-full ${item.status === '巅峰' ? 'bg-red-500' : 'bg-gray-300'}`}></div>
                      </div>
                    </div>
                    <div className="p-8 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:border-red-200 hover:bg-white transition-all shadow-sm">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-4">核心驱动技术</span>
                      <p className="text-2xl font-bold text-gray-800">{item.techPoint}</p>
                    </div>
                  </div>
                  
                  {/* 动感进度条 */}
                  <div className="pt-4">
                    <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-full transition-all duration-1000 delay-300 ${
                          item.status === '巅峰' ? 'bg-gradient-to-r from-red-600 to-orange-400' : 'bg-gray-400'
                        }`}
                        style={{ width: item.absorptionRate }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 底部醒目标语 */}
        <div className="mt-40 p-16 rounded-[4rem] bg-gradient-to-br from-red-600 to-orange-600 text-white text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <i className="fas fa-microscope text-[20rem] absolute -bottom-20 -right-20"></i>
          </div>
          <div className="relative z-10">
            <h4 className="text-5xl font-black mb-8">告别低效，拥抱纳米级精准吸收</h4>
            <p className="text-2xl font-light opacity-90 max-w-4xl mx-auto leading-relaxed mb-12">
              第三代纳米微囊技术，将虾青素从普通的脂类补剂提升到了生物医疗级的高度，真正实现空腹可吸、高效穿透。
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="bg-white/20 backdrop-blur-md px-10 py-4 rounded-2xl text-xl font-bold border border-white/20">98% 极致利用</div>
              <div className="bg-white/20 backdrop-blur-md px-10 py-4 rounded-2xl text-xl font-bold border border-white/20">不依赖胆汁分泌</div>
              <div className="bg-white/20 backdrop-blur-md px-10 py-4 rounded-2xl text-xl font-bold border border-white/20">全时段强效保护</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IterationSection;
