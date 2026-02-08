
import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
              <i className="fas fa-atom text-white text-sm"></i>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-orange-500">
              虾青素百科
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-600 hover:text-red-600 transition text-sm font-medium">关于</a>
            <a href="#production" className="text-gray-600 hover:text-red-600 transition text-sm font-medium">工艺</a>
            <a href="#iteration" className="text-gray-600 hover:text-red-600 transition text-sm font-medium">产品迭代</a>
            <a href="#benefits" className="text-gray-600 hover:text-red-600 transition text-sm font-medium">功效</a>
            <a href="#ai-assistant" className="text-gray-600 hover:text-red-600 transition text-sm font-medium">AI 咨询</a>
          </div>
          <div>
            <a href="#ai-assistant" className="bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-red-700 transition uppercase tracking-wider">
              开始对话
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
