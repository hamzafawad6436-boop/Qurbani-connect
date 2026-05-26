import React, { useEffect, useState } from 'react';
import { MessageSquare, ShieldCheck } from 'lucide-react';

interface OTPNotificationProps {
  code: string;
  isVisible: boolean;
  onClose: () => void;
}

export default function OTPNotification({ code, isVisible, onClose }: OTPNotificationProps) {
  const [shouldRender, setShouldRender] = useState(isVisible);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
      const timer = setTimeout(() => {
        onClose();
      }, 7000);
      return () => clearTimeout(timer);
    } else {
      setShouldRender(false);
    }
  }, [isVisible, onClose]);

  if (!shouldRender) return null;

  return (
    <div className="absolute top-4 left-4 right-4 z-50 animate-bounce transition-all duration-300">
      <div className="bg-slate-900/95 backdrop-blur-md border border-islamic-gold-500/30 text-white rounded-2xl shadow-2xl p-4 flex items-start gap-3">
        <div className="p-2 bg-islamic-green-600 rounded-xl text-islamic-gold-100 mt-0.5 shadow-md">
          <MessageSquare className="w-5 h-5 animate-pulse" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-islamic-gold-500 uppercase tracking-widest flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-islamic-gold-500" />
              Qurbani OTP SMS
            </span>
            <span className="text-[10px] text-gray-400">Just now</span>
          </div>
          <p className="text-sm font-medium mt-1 text-gray-100">
            Assalamu Alaikum! Your Qurbani Connect verification code is:
          </p>
          <div className="mt-2 flex items-center justify-between bg-black/30 px-3 py-1.5 rounded-lg border border-white/5">
            <span className="text-xl font-bold tracking-widest text-islamic-gold-100 font-mono">
              {code}
            </span>
            <span className="text-[10px] text-gray-400 bg-white/10 px-2 py-0.5 rounded">
              Exp: 5 mins
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
