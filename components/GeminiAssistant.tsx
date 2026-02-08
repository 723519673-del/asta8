
import React, { useState, useRef, useEffect } from 'react';
import { askGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

const GeminiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'assistant', 
      content: '您好！我是您的虾青素百科智能助手。关于每日推荐摄入量：根据 EFSA（欧洲食品安全局）及多项临床研究，成人每日摄入 4-12mg 天然虾青素是安全且有效的。您可以问我关于摄入细节或具体功效的问题。' 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    const response = await askGemini(userMessage);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setLoading(false);
  };

  return (
    <section id="ai-assistant" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Left Column: Dosage Guide */}
          <div className="lg:col-span-1 mb-12 lg:mb-0">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6">摄入指南与研究</h2>
            <div className="space-y-4">
              <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                  <i className="fas fa-capsules"></i> 每日推荐量 (RDI)
                </h4>
                <ul className="text-sm text-red-700 space-y-2">
                  <li>• <b>日常健康维护：</b> 4mg / 天</li>
                  <li>• <b>视力改善/脑部健康：</b> 6-12mg / 天</li>
                  <li>• <b>运动表现/高强度抗氧：</b> 12mg / 天</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-2 text-sm">权威参考</h4>
                <p className="text-xs text-gray-500 leading-relaxed italic">
                  "EFSA Panel on Dietetic Products (2014) 确认每日 8mg 天然虾青素对成人是安全的。FDA GRAS 通知中建议摄入范围通常在 4-12mg。"
                </p>
                <p className="text-[10px] text-gray-400 mt-4">
                  * 建议随餐服用（含油脂），可提升吸收率 2-4 倍。
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Chat Interface */}
          <div className="lg:col-span-2">
            <div className="bg-gray-50 rounded-2xl shadow-inner border border-gray-200 flex flex-col h-[600px]">
              <div className="bg-white px-6 py-4 rounded-t-2xl border-b border-gray-200 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-bold text-gray-700">在线智能咨询</span>
                </div>
                <span className="text-xs text-gray-400">基于 Gemini-3 Pro 驱动</span>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl p-4 ${
                      msg.role === 'user' 
                        ? 'bg-red-600 text-white rounded-br-none shadow-md' 
                        : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none shadow-sm'
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start animate-fade-in">
                    <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none p-4 shadow-sm flex items-center space-x-3">
                      <div className="relative flex items-center justify-center">
                        <div className="absolute w-6 h-6 border-2 border-red-100 rounded-full"></div>
                        <i className="fas fa-atom text-red-600 animate-spin text-lg"></i>
                      </div>
                      <span className="text-xs font-medium text-gray-400">AI 正在深度思考中...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-gray-200 rounded-b-2xl">
                <div className="flex space-x-4">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="例如：虾青素可以长期吃吗？对大脑有什么好处？"
                    className="flex-1 border-gray-200 border rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-red-700 transition shadow-lg disabled:opacity-50"
                  >
                    {loading ? (
                      <i className="fas fa-circle-notch animate-spin"></i>
                    ) : (
                      <i className="fas fa-paper-plane"></i>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GeminiAssistant;
