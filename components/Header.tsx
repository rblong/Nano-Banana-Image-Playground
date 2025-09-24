
import React from 'react';

const BananaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-300">
        <path d="M4 13.5c3.48-2.68 12.3-2.58 15.82.08 1.13.86.08 2.32-.9 2.32-1.34 0-12.06 0-14.02 0-1.02 0-1.12-1.5-.9-2.4z"/>
        <path d="M5.5 14c-.83-1.5-1.5-4.5-1.5-6 0-2.5 1.4-5 4-5 2.6 0 4 2.5 4 5 0 1.5-.67 4.5-1.5 6"/>
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/70 backdrop-blur-lg border-b border-slate-700/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BananaIcon />
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Nano Banana <span className="text-slate-400">Playground</span>
          </h1>
        </div>
        <a 
            href="https://github.com/rblong/Awesome-Nano-Banana-images" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-slate-400 hover:text-sky-400 transition-colors flex items-center space-x-2"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            <span>Inspired by Awesome-Nano-Banana</span>
        </a>
      </div>
    </header>
  );
};
