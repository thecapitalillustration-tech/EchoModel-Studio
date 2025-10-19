import React from 'react';
import type { GeneratedImage } from '../types';
import { Button } from './ui/Button';

interface ArtboardProps {
  images: GeneratedImage[];
  onRestart: () => void;
}

export const Artboard: React.FC<ArtboardProps> = ({ images, onRestart }) => {
  const handleDownload = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="p-6 bg-brand-secondary rounded-lg animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Your Generated Campaign Assets</h2>
        <Button onClick={onRestart} variant="secondary">Start New Shoot</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {images.map((image) => (
          <div key={image.id} className="group relative rounded-lg overflow-hidden">
            <img src={image.url} alt={image.prompt} className="w-full h-auto object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all flex items-center justify-center">
                <Button 
                    variant="primary"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleDownload(image.url, `echomodel-${image.id}.png`)}>
                    Download
                </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
