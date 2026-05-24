import { useState, useRef, useEffect } from 'react';
import { useI18n } from '../hooks/useI18n';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const botResponses: Record<string, string> = {
  celebration: "I'd love to help you plan a celebration! You can create one from your dashboard. Just click 'New Celebration' and our AI will generate a personalized plan for you.",
  companion: "Our 'Someone To Talk To' feature connects you with verified emotional companions. They're here to listen, support, and care. Would you like to browse available companions?",
  memory: "You can share your precious moments in the Memory Gallery! Upload photos, write stories, and let others celebrate with you.",
  referral: "Share your referral code with friends! When they sign up, both of you get a 10% discount and reward points. Find your code in the Rewards section.",
  vendor: "Vendors help execute your celebrations locally - from cake shops to decorators. They're verified by our team for quality and reliability.",
  pricing: "SoulSync is free to join! You only pay for the celebrations you create, based on your budget. Our AI planner helps optimize your spending.",
  help: "I can help you with: planning celebrations, finding companions, sharing memories, understanding rewards, or any platform questions. What would you like to know?",
  default: "Thanks for your message! I'm here to help with anything about SoulSync - from planning celebrations to finding emotional companions. What would you like to know?",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('celebrat') || lower.includes('birthday') || lower.includes('anniversary') || lower.includes('surprise')) return botResponses.celebration;
  if (lower.includes('companion') || lower.includes('lonely') || lower.includes('talk') || lower.includes('listen')) return botResponses.companion;
  if (lower.includes('memory') || lower.includes('photo') || lower.includes('share') || lower.includes('gallery')) return botResponses.memory;
  if (lower.includes('referral') || lower.includes('reward') || lower.includes('discount') || lower.includes('invite')) return botResponses.referral;
  if (lower.includes('vendor') || lower.includes('cake') || lower.includes('decorat') || lower.includes('florist')) return botResponses.vendor;
  if (lower.includes('price') || lower.includes('cost') || lower.includes('free') || lower.includes('pay')) return botResponses.pricing;
  if (lower.includes('help') || lower.includes('what can')) return botResponses.help;
  return botResponses.default;
}

export default function Chatbot() {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, text: "Hi! I'm your SoulSync assistant. How can I help you today?", sender: 'bot', timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now(), text: input, sender: 'user', timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const botMsg: Message = { id: Date.now() + 1, text: getBotResponse(input), sender: 'bot', timestamp: new Date() };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center ${isOpen ? 'bg-gray-800 hover:bg-gray-900' : 'bg-gradient-to-br from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 shadow-rose-200 hover:shadow-rose-300'}`}>
        {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
      </button>
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-[360px] max-w-[calc(100vw-3rem)] bg-white rounded-3xl shadow-2xl shadow-rose-200/50 border border-gray-100 overflow-hidden flex flex-col" style={{ height: '480px' }}>
          <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-5 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center"><Bot className="w-5 h-5 text-white" /></div>
            <div><h3 className="text-white font-semibold text-sm">{t('chatbot.title')}</h3><p className="text-rose-100 text-xs">Always here to help</p></div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'bot' && <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center flex-shrink-0"><Bot className="w-3.5 h-3.5 text-white" /></div>}
                <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.sender === 'user' ? 'bg-rose-500 text-white rounded-br-md' : 'bg-white border border-gray-100 text-gray-700 rounded-bl-md shadow-sm'}`}>{msg.text}</div>
                {msg.sender === 'user' && <div className="w-7 h-7 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0"><User className="w-3.5 h-3.5 text-gray-500" /></div>}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-2 items-start">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center flex-shrink-0"><Bot className="w-3.5 h-3.5 text-white" /></div>
                <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-3 border-t border-gray-100 bg-white">
            <div className="flex items-center gap-2">
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder={t('chatbot.placeholder')} className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-200/50 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-300" />
              <button onClick={handleSend} disabled={!input.trim()} className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-200 hover:from-rose-600 hover:to-pink-600 transition-all disabled:opacity-40"><Send className="w-4 h-4 text-white" /></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
