
import React from 'react';

interface HeaderProps {
  credits: number;
}

export const Header: React.FC<HeaderProps> = ({ credits }) => {
  return (
    <header className="bg-brand-secondary p-4 flex justify-between items-center border-b border-gray-700">
      <h1 className="text-xl font-bold text-white">
        <span role="img" aria-label="factory emoji">🏭</span> EchoModel Studio
      </h1>
      <div className="flex items-center gap-2 bg-brand-primary px-3 py-1.5 rounded-full text-brand-light">
        <span className="font-mono font-semibold text-yellow-400">{credits}</span>
        <span className="text-sm">Credits</span>
      </div>
    </header>
  );
};
