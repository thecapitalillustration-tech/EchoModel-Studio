import React, { useState, useRef } from 'react';
import { Button } from './ui/Button';
import { PRODUCT_SHOOT_COST } from '../constants';

interface ProductUploaderProps {
  onImageUpload: (file: File) => void;
  onGenerate: () => void;
  isReady: boolean;
  isLoading: boolean;
  onCategoryChange: (category: string) => void;
  selectedCategory: string;
}

export const ProductUploader: React.FC<ProductUploaderProps> = ({ 
  onImageUpload, 
  onGenerate, 
  isReady, 
  isLoading,
  onCategoryChange,
  selectedCategory
}) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageUpload(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="p-6 bg-brand-secondary rounded-lg">
        <h2 className="text-xl font-bold mb-4">Upload Product Image</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div 
                onClick={handleBoxClick}
                className="w-full h-48 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center cursor-pointer hover:border-brand-accent transition-colors bg-brand-primary">
                <input type="file" accept="image/png, image/jpeg" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                {preview ? (
                    <img src={preview} alt="Product preview" className="max-h-full max-w-full object-contain" />
                ) : (
                    <div className="text-center text-gray-400">
                        <p>Click or drag to upload</p>
                        <p className="text-xs">(PNG with transparent background recommended)</p>
                    </div>
                )}
            </div>
            
            <div className="space-y-4">
                {preview && (
                     <div className="animate-fade-in">
                        <label htmlFor="product-category" className="block text-sm font-medium text-gray-400 mb-1">Enter Product Name / Category</label>
                        <input
                          id="product-category"
                          type="text"
                          value={selectedCategory}
                          onChange={(e) => onCategoryChange(e.target.value)}
                          placeholder="e.g., 'Red Coca-Cola T-Shirt' or 'Fashion'"
                          className="w-full bg-brand-primary border border-gray-600 rounded-md p-2 focus:ring-brand-accent focus:border-brand-accent"
                        />
                    </div>
                )}
                <Button onClick={onGenerate} disabled={!isReady || isLoading} isLoading={isLoading} className="w-full">
                    Start Generation Process ({PRODUCT_SHOOT_COST} Credits)
                </Button>
            </div>
        </div>
    </div>
  );
};