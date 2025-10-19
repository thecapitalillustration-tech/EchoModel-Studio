import React, { createContext, useContext, useState, ReactNode } from 'react';

// This context is not fully utilized in the current app structure
// but is provided as a placeholder for future state management expansion.

interface GenerationContextType {
  isGenerating: boolean;
  setIsGenerating: (isGenerating: boolean) => void;
  progress: number;
  setProgress: (progress: number) => void;
}

const GenerationContext = createContext<GenerationContextType | undefined>(undefined);

export const GenerationProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const value = {
    isGenerating,
    setIsGenerating,
    progress,
    setProgress,
  };

  return (
    <GenerationContext.Provider value={value}>
      {children}
    </GenerationContext.Provider>
  );
};

export const useGenerationContext = () => {
  const context = useContext(GenerationContext);
  if (context === undefined) {
    throw new Error('useGenerationContext must be used within a GenerationProvider');
  }
  return context;
};
