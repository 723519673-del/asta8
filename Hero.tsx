
import React from 'react';

const Hero: React.FC = () => {
  // 核心主图：最接近用户提供的雨生红球藻红色球体细胞显微图
  const mainImage = "https://miaobi-lite.bj.bcebos.com/miaobi/5mao/b%276Zuo55Sf57qi55CD6Je7XzE3MzY3ODQzMjMuNzIzNjUzNg%3D%3D%27/0.png";
  // 备用图：科学艺术感微距
  const fallbackImage = "https://images.unsplash.com/photo-1614850715649-1d0106293bd1?q=80&w=1200&auto=format&fit=crop";

  return (
    <div className="relative overflow-hidden bg-white pt-16 pb-32">
      {/* 背景装饰：流体渐变层 */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-red-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl leading-tight">
              <span className="block text-red-600">雨生红球藻</span>
              <span className="block text-3xl sm:text-4xl mt-2 text-gray-700">自然界最纯粹的虾青素源</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
              并非所有虾青素都一样。源自雨生红球藻的天然<b>左旋虾青素 (3S, 3'S)</b> 拥有最高的生物活性和人体吸收率，能够有效穿透血脑屏障，为全身细胞提供深层保护。
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#comparison" className="inline-flex items-center px-8 py-4 border border-transparent text-base font-bold rounded-full shadow-lg text-white bg-red-600 hover:bg-red-700 transition-all transform hover:-translate-y-1">
                对比不同种类
              </a>
              <a href="#benefits" className="inline-flex items-center px-8 py-4 border-2 border-gray-200 text-base font-bold rounded-full text-gray-700 bg-white hover:bg-gray-50 transition-all transform hover:-translate-y-1">
                查看临床功效
              </a>
            </div>
            
            <div className="mt-8 flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <i className="fas fa-check-circle text-green-500 mr-2"></i>
                天然 3S,3'S 结构
              </div>
              <div className="flex items-center">
                <i className="fas fa-check-circle text-green-500 mr-2"></i>
                极高生物利用度
              </div>
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0 relative group">
            {/* 艺术发光背景 */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-orange-400 rounded-3xl blur-3xl opacity-20 group-hover:opacity-30 transition duration-700"></div>
            
            <div className="relative bg-white p-2 rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden transform transition duration-500 group-hover:scale-[1.01]">
              <img
                src={mainImage} 
                alt="雨生红球藻显微镜下的红色细胞"
                className="rounded-[2rem] object-cover h-[550px] w-full brightness-105 contrast-110"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== fallbackImage) {
                    target.src = fallbackImage;
                  }
                }}
              />
              
              {/* 浮动状态卡片：增强专业感 */}
              <div className="absolute bottom-10 right-10 left-10 md:left-auto md:w-72 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-white/20 transform transition-all duration-500 group-hover:translate-y-[-10px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white shadow-inner">
                    <i className="fas fa-microscope text-xl"></i>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">显微观察记录</p>
                    <p className="text-sm font-bold text-gray-800">Haematococcus pluvialis</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  图中红色的球状结构即为处于休眠期的雨生红球藻。这种厚壁孢子积累了高浓度的虾青素，以抵抗极端的环境应激。
                </p>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-red-600 px-2 py-0.5 bg-red-50 rounded">核心成分：左旋虾青素</span>
                  <span className="text-[10px] text-gray-400 italic">400x 放大</span>
                </div>
              </div>
            </div>
            
            {/* 装饰性气泡 */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-red-100 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-orange-100 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
