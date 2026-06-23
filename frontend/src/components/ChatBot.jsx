import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { useCity } from '../context/CityContext';

export default function ChatBot() {
  const { activeCity, language, setLanguage } = useCity();
  const [messages, setMessages] = useState([
    { role: 'assistant', text: `Hello! I am your AI Assistant for ${activeCity.name}. Ask me anything about local air quality.` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef(null);

  const presetQuestions = [
    "What are the main pollution sources?",
    "Is it safe to go outside?",
    "How can I reduce emissions?"
  ];

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // When city changes, reset chat
  useEffect(() => {
    setMessages([
      { role: 'assistant', text: `Hello! I am your AI Assistant for ${activeCity.name}. Ask me anything about local air quality.` }
    ]);
  }, [activeCity.name]);

  const handleSend = async (text) => {
    if (!text.trim()) return;
    
    const newMessages = [...messages, { role: 'user', text }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city_id: activeCity.name.toLowerCase(),
          question: text,
          language: language
        })
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        setMessages([...newMessages, { role: 'assistant', text: data.answer }]);
      } else {
        setMessages([...newMessages, { role: 'assistant', text: 'Sorry, I encountered an error. System might be offline.' }]);
      }
    } catch (error) {
      setMessages([...newMessages, { role: 'assistant', text: 'Network error connecting to AI.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-surface-dim rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 hover:scale-105 transition-all z-50"
      >
        <span className="material-symbols-outlined text-[28px]">
          {isOpen ? 'close' : 'smart_toy'}
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[380px] h-[550px] flex flex-col bg-surface-container-lowest/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/10 z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10 bg-surface-container/80">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[18px]">smart_toy</span>
              </div>
              <h3 className="font-body-md text-sm font-bold text-on-surface uppercase tracking-wider">AI Assistant</h3>
            </div>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-surface-container border border-white/10 rounded px-2 py-1 text-data-mono font-data-mono text-xs text-on-surface hover:border-primary/50 outline-none transition-colors"
            >
              <option value="English">EN</option>
              <option value="Hindi">HI</option>
              <option value="Tamil">TA</option>
            </select>
          </div>

          {/* Messages */}
          <div className="flex-grow p-4 overflow-y-auto custom-scrollbar flex flex-col gap-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl p-3 text-sm font-body-md ${
                  msg.role === 'user' 
                    ? 'bg-primary text-surface-dim rounded-br-sm' 
                    : 'bg-surface-container text-on-surface rounded-bl-sm border border-white/5'
                }`}>
                  {msg.role === 'user' ? (
                    msg.text
                  ) : (
                    <div className="prose prose-sm prose-invert max-w-none">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-surface-container text-on-surface rounded-2xl p-3 rounded-bl-sm border border-white/5 flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Questions */}
          <div className="px-4 pb-3 flex flex-col gap-2">
            {presetQuestions.map((q, i) => (
              <button 
                key={i}
                onClick={() => handleSend(q)}
                className="text-left text-[11px] font-data-mono bg-surface-container border border-white/10 text-on-surface hover:text-primary hover:border-primary/50 px-4 py-2 rounded-lg transition-colors leading-relaxed"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 bg-surface-container/50 border-t border-white/10 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Message AI Assistant..."
              className="flex-grow bg-surface-container-lowest rounded-full px-4 py-2.5 text-sm text-on-surface font-body-md border border-white/10 focus:outline-none focus:border-primary/50 transition-colors"
            />
            <button 
              onClick={() => handleSend(input)}
              disabled={!input.trim() || isLoading}
              className="w-11 h-11 rounded-full bg-primary text-surface-dim flex items-center justify-center disabled:opacity-50 hover:bg-primary/90 transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
