import React from 'react';

interface GenerationProgressProps {
  progress: number;
  message: string;
}

export const GenerationProgress: React.FC<GenerationProgressProps> = ({ progress, message }) => {
  return (
    <div className="p-6 bg-brand-secondary rounded-lg animate-fade-in">
      <h2 className="text-xl font-bold mb-4">Generation in Progress...</h2>
      <div className="w-full bg-brand-primary rounded-full h-2.5">
        <div 
          className="bg-brand-accent h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-center mt-3 text-gray-400 font-mono text-sm">{message}</p>
    </div>
  );
};
