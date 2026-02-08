
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <i className="fas fa-atom text-white text-sm"></i>
              </div>
              <span className="text-xl font-bold">虾青素百科</span>
            </div>
            <p className="text-gray-400 max-w-sm">
              致力于传播科学、准确的营养学知识。本网站仅供科普参考，不作为医疗诊断建议。
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">快速链接</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#about" className="hover:text-red-500 transition">关于我们</a></li>
              <li><a href="#benefits" className="hover:text-red-500 transition">研究功效</a></li>
              <li><a href="#science" className="hover:text-red-500 transition">科学文献</a></li>
              <li><a href="#faq" className="hover:text-red-500 transition">常见问题</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">关注我们</h4>
            <div className="flex space-x-4 text-2xl">
              <a href="#" className="text-gray-400 hover:text-white transition"><i className="fab fa-weixin"></i></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><i className="fab fa-weibo"></i></a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} 虾青素百科. 保留所有权利。
        </div>
      </div>
    </footer>
  );
};

export default Footer;
