import React, { useState } from 'react';
import { Shield, Check, X, AlertTriangle, UserCheck, Search, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { AppLanguage } from '../types';

interface ModerationPanelProps {
  language: AppLanguage;
  isDark: boolean;
  onClose: () => void;
}

interface ModerationUser {
  id: string;
  name: string;
  phone: string;
  city: string;
  reportsCount: number;
  reason: string;
  status: 'pending' | 'verified' | 'banned';
}

export default function ModerationPanel({ language, isDark, onClose }: ModerationPanelProps) {
  const [activeTab, setActiveTab] = useState<'reports' | 'verifications'>('reports');
  const [users, setUsers] = useState<ModerationUser[]>([
    {
      id: 'rep1',
      name: 'Kamran FakeProfile',
      phone: '+92 301 4455889',
      city: 'Karachi',
      reportsCount: 4,
      reason: 'Spamming random budgets and listing irrelevant ads.',
      status: 'pending',
    },
    {
      id: 'rep2',
      name: 'Zia Butt Butcher',
      phone: '+92 312 9900887',
      city: 'Lahore',
      reportsCount: 3,
      reason: 'Selling commercial butcher services in group matching chat.',
      status: 'pending',
    },
    {
      id: 'ver1',
      name: 'Arsalan Jalil',
      phone: '+92 332 5544331',
      city: 'Islamabad',
      reportsCount: 0,
      reason: 'Submitted proof of address and CNIC verification.',
      status: 'pending',
    },
    {
      id: 'ver2',
      name: 'Rehman Siddiqui',
      phone: '+92 321 8877112',
      city: 'Karachi',
      reportsCount: 0,
      reason: 'Submitted electricity bill and live profile self-portrait.',
      status: 'pending',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  const handleAction = (id: string, action: 'verify' | 'ban' | 'dismiss') => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          if (action === 'verify') return { ...u, status: 'verified' };
          if (action === 'ban') return { ...u, status: 'banned' };
          if (action === 'dismiss') return { ...u, status: 'verified' }; // Dismiss returns as valid verified
        }
        return u;
      })
    );
  };

  const filteredUsers = users.filter((u) => {
    const isReportTab = activeTab === 'reports' ? u.reportsCount > 0 : u.reportsCount === 0;
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.city.toLowerCase().includes(searchQuery.toLowerCase());
    return isReportTab && matchesSearch;
  });

  return (
    <div className={`p-4 rounded-3xl border flex flex-col h-full ${
      isDark ? 'bg-slate-900 border-slate-750' : 'bg-[#fcfbf7] border-islamic-green-100'
    }`}>
      {/* Title */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100/10 mb-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-islamic-gold-500 animate-pulse" />
          <div>
            <h3 className="text-sm font-bold text-islamic-green-700 font-serif">
              {language === 'en' ? 'Community Moderation' : 'کمیونٹی ماڈریشن پینل'}
            </h3>
            <p className="text-[10px] text-gray-500">
              {language === 'en' ? 'Trust & Safety Dashboard' : 'اعتماد اور حفاظت کا ڈیش بورڈ'}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-xs px-2.5 py-1 rounded-lg hover:bg-black/5 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 transition"
        >
          {language === 'en' ? 'Exit' : 'باہر'}
        </button>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2 mb-4 bg-black/5 dark:bg-white/5 p-1 rounded-xl">
        <button
          onClick={() => setActiveTab('reports')}
          className={`py-1.5 text-xs font-semibold rounded-lg transition ${
            activeTab === 'reports'
              ? 'bg-red-500 text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          ⚠️ {language === 'en' ? 'Reported Users' : 'رپورٹ شدہ کسٹمرز'}
        </button>
        <button
          onClick={() => setActiveTab('verifications')}
          className={`py-1.5 text-xs font-semibold rounded-lg transition ${
            activeTab === 'verifications'
              ? 'bg-islamic-green-600 text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          🛡️ {language === 'en' ? 'Verify Profiles' : 'شناخت کی تصدیق'}
        </button>
      </div>

      {/* Search Input */}
      <div className="relative mb-3">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
        <input
          type="text"
          placeholder={language === 'en' ? 'Search by name or city...' : 'نام یا شہر سے تلاش کریں...'}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full pl-9 pr-4 py-1.5 text-xs rounded-xl border focus:outline-none focus:ring-1 ${
            isDark
              ? 'bg-slate-800 border-slate-700 text-white focus:ring-islamic-gold-500'
              : 'bg-white border-gray-200 text-gray-800 focus:ring-islamic-green-600'
          }`}
        />
      </div>

      {/* List Container */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[320px]">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto opacity-60 mb-2" />
            <p className="text-xs text-gray-500">
              {language === 'en' ? 'Queue is clear! All secure.' : 'قطار صاف ہے! سب محفوظ ہے۔'}
            </p>
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className={`p-3 rounded-2xl border transition-all ${
                isDark
                  ? 'bg-slate-800/60 border-slate-700'
                  : 'bg-white border-islamic-green-50 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-gray-800 dark:text-gray-100 flex items-center gap-1">
                    {user.name}
                    {user.status === 'verified' && (
                      <span className="text-[9px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.2 rounded font-sans font-normal">
                        Verified
                      </span>
                    )}
                    {user.status === 'banned' && (
                      <span className="text-[9px] bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 px-1.5 py-0.2 rounded font-sans font-normal">
                        Banned
                      </span>
                    )}
                  </h4>
                  <p className="text-[9px] text-gray-500 mt-0.5 mt-1 font-mono">
                    {user.phone} ({user.city})
                  </p>
                </div>
                {activeTab === 'reports' && (
                  <span className="text-[10px] bg-red-100 dark:bg-red-900/60 text-red-700 dark:text-red-300 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    {user.reportsCount} Reports
                  </span>
                )}
              </div>

              <div className="mt-2 bg-black/5 dark:bg-black/30 p-2 rounded-xl border border-black/[0.02]">
                <p className="text-[10px] text-gray-600 dark:text-gray-300 italic">
                  &ldquo;{user.reason}&rdquo;
                </p>
              </div>

              {user.status === 'pending' && (
                <div className="mt-3 flex gap-2 justify-end">
                  <button
                    onClick={() => handleAction(user.id, activeTab === 'reports' ? 'dismiss' : 'verify')}
                    className="flex items-center gap-1 text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-2.5 py-1 rounded-lg transition active:scale-95"
                  >
                    <Check className="w-3 h-3" />
                    {activeTab === 'reports' ? 'Dismiss Report' : 'Approve Verify'}
                  </button>
                  <button
                    onClick={() => handleAction(user.id, 'ban')}
                    className="flex items-center gap-1 text-[10px] bg-red-600 hover:bg-red-700 text-white font-semibold px-2.5 py-1 rounded-lg transition active:scale-95"
                  >
                    <X className="w-3 h-3" />
                    Banish User
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
