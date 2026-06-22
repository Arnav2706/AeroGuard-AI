import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MessageSquare, Send, User, Settings2, ShieldAlert } from 'lucide-react';

const API_URL = 'http://localhost:8000';

const CITIES = ['Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'Kolkata', 'Hyderabad'];
const PROFILES = ['General Public', 'Child', 'Elderly', 'Asthma Patient', 'Outdoor Worker'];
const LANGUAGES = ['English', 'Hindi', 'Tamil'];

export default function CopilotChat() {
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const [profile, setProfile] = useState('Asthma Patient');
  const [language, setLanguage] = useState('English');
  
  const [advisories, setAdvisories] = useState([]);
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', content: 'Hello! I am your Environmental Intelligence RAG Copilot. Ask me why pollution is high today, or ask for personalized health advice.' }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  // Fetch Personalized Advisory
  useEffect(() => {
    const fetchAdvisory = async () => {
      setLoadingAdvice(true);
      try {
        const res = await axios.get(`${API_URL}/api/analyze/${selectedCity}?profile=${encodeURIComponent(profile)}&language=${encodeURIComponent(language)}`);
        if (res.data.status === 'success') {
          setAdvisories(res.data.data.advisories);
        }
      } catch (err) {
        console.error(err);
      }
      setLoadingAdvice(false);
    };
    fetchAdvisory();
  }, [selectedCity, profile, language]);

  // Handle RAG Chat
  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userMsg = inputMsg;
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setInputMsg('');

    try {
      const res = await axios.post(`${API_URL}/api/chat`, {
        city_id: selectedCity,
        question: userMsg
      });
      if (res.data.status === 'success') {
        setChatHistory(prev => [...prev, { role: 'assistant', content: res.data.answer }]);
      }
    } catch (err) {
      setChatHistory(prev => [...prev, { role: 'assistant', content: 'Error connecting to RAG agent.' }]);
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row gap-6 animate-in fade-in duration-500">
      
      {/* Settings & Profile Pane */}
      <div className="w-full md:w-80 space-y-6 flex flex-col">
        <div className="glass-panel p-6 flex-1">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Settings2 className="text-primary" /> Settings
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">City</label>
              <select 
                value={selectedCity} 
                onChange={e => setSelectedCity(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary"
              >
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            
            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Health Profile</label>
              <select 
                value={profile} 
                onChange={e => setProfile(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary"
              >
                {PROFILES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Alert Language</label>
              <select 
                value={language} 
                onChange={e => setLanguage(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white outline-none focus:border-primary"
              >
                {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700/50">
             <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
               <ShieldAlert className="w-4 h-4 text-warning" /> Active Advisories
             </h3>
             {loadingAdvice ? (
               <p className="text-sm text-slate-500 animate-pulse">Generating...</p>
             ) : (
               <ul className="space-y-3">
                 {advisories.map((adv, i) => (
                   <li key={i} className="text-sm text-slate-300 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                     {adv}
                   </li>
                 ))}
               </ul>
             )}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 glass-panel flex flex-col relative overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/50 flex items-center gap-3">
           <div className="p-2 bg-primary/20 rounded-lg">
             <MessageSquare className="w-5 h-5 text-primary" />
           </div>
           <div>
             <h3 className="font-semibold text-white">Environmental RAG Agent</h3>
             <p className="text-xs text-slate-400">Powered by LangGraph & News APIs</p>
           </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {chatHistory.map((msg, i) => (
            <div key={i} className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-secondary text-white' : 'bg-primary/20 text-primary'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Wind className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-secondary text-white rounded-tr-none' : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none'}`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-700/50 bg-slate-800/30 flex gap-2">
          <input 
            type="text" 
            value={inputMsg}
            onChange={e => setInputMsg(e.target.value)}
            placeholder="Ask about pollution causes, news, or trends..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white outline-none focus:border-primary transition-colors"
          />
          <button type="submit" className="bg-primary hover:bg-primary/90 text-slate-900 px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
            <Send className="w-4 h-4" /> <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
      
    </div>
  );
}
