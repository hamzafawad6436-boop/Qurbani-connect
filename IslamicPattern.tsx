import React from 'react';

export default function IslamicPattern({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none opacity-[0.03] ${className}`}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="islamic-geom" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 30,0 L 60,30 L 30,60 L 0,30 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="30" cy="30" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="0" cy="0" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="60" cy="0" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="0" cy="60" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="60" cy="60" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
            <path
              d="M 0,0 L 60,60 M 60,0 L 0,60"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeDasharray="2,2"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-geom)" />
      </svg>
    </div>
  );
}

export function IslamicBorder() {
  return (
    <div className="flex items-center justify-between px-4 py-2 pointer-events-none select-none">
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#cca53d]/40 to-transparent" />
      <div className="mx-2 text-xs text-[#cca53d] font-serif">❈</div>
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#cca53d]/40 to-transparent" />
    </div>
  );
}
