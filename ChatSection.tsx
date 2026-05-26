import React, { useState, useRef, useEffect } from 'react';
import { Send, Phone, User, CheckCheck, Landmark, MessageSquare } from 'lucide-react';
import { ChatMessage, AppLanguage } from '../types';

interface ChatSectionProps {
  currentUserId: string;
  currentUserName: string;
  language: AppLanguage;
  isDark: boolean;
  members: any[];
}

export default function ChatSection({
  currentUserId,
  currentUserName,
  language,
  isDark,
  members,
}: ChatSectionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      senderId: 'sys',
      senderName: 'System',
      text: language === 'en' 
        ? '🕊️ Welcome to your private Qurbani Group Chat! Only verified members can text here.' 
        : '🕊️ آپ کے پرائیویٹ قربانی گروپ چیٹ میں خوش آمدید! صرف تصدیق شدہ ممبران یہاں پیغام بھیج سکتے ہیں۔',
      timestamp: '09:12 AM',
      isSystem: true,
    },
    {
      id: 'm2',
      senderId: 'mem1',
      senderName: 'Muhammad Ali',
      text: language === 'en'
        ? 'Assalamu Alaikum brother! JazakAllah for creating this group. Our Cow has been successfully matched.'
        : 'السلام علیکم بھائی! گروپ بنانے کا بہت شکریہ۔ ہماری گائے کا ملاپ کامیابی سے ہو گیا ہے۔',
      timestamp: '09:15 AM',
    },
    {
      id: 'm3',
      senderId: 'mem2',
      senderName: 'Farhan Sheikh',
      text: language === 'en'
        ? 'Wa Alaikum Assalam! I reside in Gulshan. What is the plan for bringing the animal to the site?'
        : 'وعلیکم السلام! میں گلشن میں رہتا ہوں۔ جانور کو یہاں لانے کا کیا منصوبہ ہے؟',
      timestamp: '09:18 AM',
    },
    {
      id: 'm4',
      senderId: 'mem3',
      senderName: 'Sajid Ansari',
      text: language === 'en'
        ? 'I have checked with the Sohrab Goth mandi, transport cost will be around 14,000 PKR, which is 2,000 PKR per part!'
        : 'میں نے سہراب گوٹھ منڈی سے معلوم کیا ہے، ٹرانسپورٹ کا خرچہ تقریباً 14,000 روپے آئے گا، یعنی فی حصہ 2,000 روپے!',
      timestamp: '09:22 AM',
    },
  ]);

  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      senderId: currentUserId,
      senderName: currentUserName || 'You',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Simulated responses based on keyword tracking
    setTimeout(() => {
      const lowerText = inputText.toLowerCase();
      let replyText = '';
      let replierName = members[Math.floor(Math.random() * members.length)]?.name || 'Farhan Sheikh';
      if (replierName === currentUserName) {
        replierName = 'Muhammad Ali';
      }

      const isUrdu = language === 'ur';

      if (lowerText.includes('salam') || lowerText.includes('السلام')) {
        replyText = isUrdu 
          ? 'وعلیکم السلام بھائی! اللہ تعالیٰ ہماری کوشش کو قبول فرمائے۔' 
          : 'Wa Alaikum Assalam! May Allah accept our sacrifices.';
      } else if (lowerText.includes('butcher') || lowerText.includes('قصائی') || lowerText.includes('qasai')) {
        replyText = isUrdu
          ? 'جی، میں نے ایک قصائی سے بات کی ہے جو عید کے پہلے دن صبح 8 بجے آسکتا ہے۔'
          : 'Yes, I have spoken to a professional butcher who can come on the first day around 8 AM.';
      } else if (lowerText.includes('mandi') || lowerText.includes('جانور') || lowerText.includes('animal') || lowerText.includes('mela')) {
        replyText = isUrdu
          ? 'ہمیں اتوار کو جانور خریدنے منڈی جانا چاہیے۔ مل کر چلیں گے تو اچھا سودا ملے گا۔'
          : 'We should visit the mandi together on Sunday to purchase the animal. A joint visit yields a better price.';
      } else if (lowerText.includes('cost') || lowerText.includes('بجٹ') || lowerText.includes('budget') || lowerText.includes('paisa')) {
        replyText = isUrdu
          ? 'سارے اخراجات جیسے ٹرانسپورٹ، چارہ اور قصائی کا خرچہ 7 حصوں میں برابر تقسیم ہو گا۔'
          : 'All overhead costs like transport, feed and butcher charges will be shared equally among 7 parts.';
      } else {
        replyText = isUrdu
          ? 'بہترین مشورہ ہے بھائی۔ ہمیں باقی سب سے بھی اس پر رائے لینی چاہئے۔'
          : 'That sounds perfect brother. We should proceed with this coordination.';
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          senderId: 'simulated_reply',
          senderName: replierName,
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1500);
  };

  return (
    <div className={`flex flex-col h-[400px] rounded-2xl border ${
      isDark 
        ? 'bg-slate-900 border-slate-700/60' 
        : 'bg-[#fcfbf7] border-islamic-green-100'
    } overflow-hidden shadow-inner`}>
      
      {/* Header Info */}
      <div className={`px-4 py-2.5 flex items-center justify-between border-b ${
        isDark ? 'bg-slate-800/80 border-slate-700 text-slate-100' : 'bg-islamic-green-50/50 border-islamic-green-100 text-islamic-green-800'
      }`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-islamic-green-600 flex items-center justify-center text-white text-xs font-bold font-serif shadow-sm">
            🌙
          </div>
          <div>
            <h4 className="text-xs font-bold flex items-center gap-1">
              {language === 'en' ? 'Group Discussion' : 'گروپ گفتگو'}
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </h4>
            <p className="text-[10px] text-gray-500">
              {language === 'en' ? 'Active now for coordination' : 'رابطے کے لیے فعال ہے'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg) => {
          const isMe = msg.senderId === currentUserId;
          const isSys = msg.isSystem;

          if (isSys) {
            return (
              <div key={msg.id} className="text-center py-1">
                <span className={`inline-block py-1 px-3 rounded-full text-[10px] font-medium ${
                  isDark ? 'bg-slate-800 text-islamic-gold-100 border border-slate-700' : 'bg-islamic-green-50 text-islamic-green-700 border border-islamic-green-100/40'
                }`}>
                  {msg.text}
                </span>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
            >
              <span className={`text-[10px] font-semibold mb-0.5 px-1 ${
                isMe ? 'text-islamic-gold-600' : 'text-islamic-green-750'
              }`}>
                {msg.senderName}
              </span>
              <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs shadow-sm ${
                isMe
                  ? 'bg-islamic-green-600 text-white rounded-tr-none'
                  : isDark
                    ? 'bg-slate-800 text-gray-100 rounded-tl-none border border-slate-700'
                    : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
              }`}>
                <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                <div className={`text-[8px] mt-1 text-right flex items-center justify-end gap-1 ${
                  isMe ? 'text-emerald-100/75' : 'text-gray-400'
                }`}>
                  {msg.timestamp}
                  {isMe && <CheckCheck className="w-3 h-3 text-emerald-100" />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      {/* Footer Form */}
      <form onSubmit={handleSend} className={`p-2 border-t ${
        isDark ? 'bg-slate-800/80 border-slate-750' : 'bg-white border-islamic-green-100/40'
      } flex items-center gap-1.5`}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={language === 'en' ? 'Ask group about butcher, cost, transport...' : 'قصائی، قیمت، ٹرانسپورٹ کے بارے میں پوچھیں...'}
          className={`flex-1 text-xs px-3 py-2 rounded-xl border focus:outline-none focus:ring-1 ${
            isDark
              ? 'bg-slate-900 border-slate-700 text-white focus:ring-islamic-gold-500'
              : 'bg-gray-50 border-gray-200 text-gray-800 focus:ring-islamic-green-600'
          }`}
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-islamic-green-600 text-white hover:bg-islamic-green-700 transition shadow-sm active:scale-95"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
