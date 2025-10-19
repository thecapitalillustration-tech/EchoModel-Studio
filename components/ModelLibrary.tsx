
import React from 'react';
import type { EchoModel } from '../types';
import { Button } from './ui/Button';

interface ModelLibraryProps {
  models: EchoModel[];
  onSelectModel: (model: EchoModel) => void;
  onNewModelClick: () => void;
  selectedModelId?: string | null;
}

export const ModelLibrary: React.FC<ModelLibraryProps> = ({ models, onSelectModel, onNewModelClick, selectedModelId }) => {
  return (
    <div className="p-6 bg-brand-secondary rounded-lg">
      <h2 className="text-xl font-bold mb-4">Your Exclusive Model Library</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
        {models.map(model => (
          <div
            key={model.id}
            className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${selectedModelId === model.id ? 'border-brand-accent scale-105' : 'border-transparent hover:border-brand-accent'}`}
            onClick={() => onSelectModel(model)}
          >
            <img src={`data:image/png;base64,${model.avatarBase64}`} alt={model.name} className="w-full h-48 object-cover object-top" />
            <div className="p-2 bg-brand-primary">
              <p className="text-sm font-semibold truncate">{model.name}</p>
            </div>
          </div>
        ))}
        <div 
          onClick={onNewModelClick}
          className="flex flex-col items-center justify-center bg-brand-primary rounded-lg border-2 border-dashed border-gray-600 hover:border-brand-accent transition-colors cursor-pointer min-h-[14rem]">
          <span className="text-4xl text-gray-500">+</span>
          <p className="mt-2 text-sm font-semibold text-gray-400">New Model</p>
        </div>
      </div>
       {!models.length && (
         <p className="text-center text-gray-400 mt-4">Your library is empty. Click "New Model" to create your first EchoModel!</p>
      )}
    </div>
  );
};
