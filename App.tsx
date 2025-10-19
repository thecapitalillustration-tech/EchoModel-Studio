import React, { useState } from 'react';
import { Header } from './components/Header';
import { ModelLibrary } from './components/ModelLibrary';
import { ModelConstructor } from './components/ModelConstructor';
import { ProductUploader } from './components/ProductUploader';
import { Artboard } from './components/Artboard';
import { GenerationProgress } from './components/GenerationProgress';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateModelAvatar, generateProductShoot } from './services/geminiService';
import type { EchoModel, ModelGenerationParams, GeneratedImage } from './types';
import { INITIAL_CREDITS, MODEL_GENERATION_COST, PRODUCT_SHOOT_COST, GENERATION_STEPS } from './constants';

const App: React.FC = () => {
  const [credits, setCredits] = useLocalStorage('credits', INITIAL_CREDITS);
  const [models, setModels] = useLocalStorage<EchoModel[]>('models', []);
  const [selectedModel, setSelectedModel] = useState<EchoModel | null>(null);
  const [productImageFile, setProductImageFile] = useState<File | null>(null);
  const [productCategory, setProductCategory] = useState<string>('');
  
  const [isConstructorOpen, setIsConstructorOpen] = useState(false);
  const [isGeneratingModel, setIsGeneratingModel] = useState(false);
  const [isGeneratingShoot, setIsGeneratingShoot] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generationMessage, setGenerationMessage] = useState('');

  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const handleGenerateModel = async (params: ModelGenerationParams) => {
    if (credits < MODEL_GENERATION_COST) {
      setError("Not enough credits to generate a model.");
      return;
    }
    setIsGeneratingModel(true);
    setError(null);
    try {
      const avatarBase64 = await generateModelAvatar(params);
      const newModel: EchoModel = {
        id: `model-${Date.now()}`,
        name: `${params.gender} - ${params.ethnicity}`,
        params,
        avatarBase64,
      };
      setModels(prev => [...prev, newModel]);
      setCredits(prev => prev - MODEL_GENERATION_COST);
      setIsConstructorOpen(false);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Failed to generate model.');
    } finally {
      setIsGeneratingModel(false);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result.split(',')[1]);
      };
      reader.onerror = error => reject(error);
    });
  }

  const handleGenerateShoot = async () => {
    if (!selectedModel || !productImageFile) return;
    if (credits < PRODUCT_SHOOT_COST) {
      setError("Not enough credits for a product shoot.");
      return;
    }

    setIsGeneratingShoot(true);
    setGeneratedImages([]);
    setError(null);
    setGenerationProgress(0);
    setGenerationMessage(GENERATION_STEPS[0]);

    let progressInterval: ReturnType<typeof setInterval> | null = null;
    try {
      progressInterval = setInterval(() => {
        setGenerationProgress(prev => {
          const nextStep = prev + 1;
          if (nextStep < GENERATION_STEPS.length) {
            setGenerationMessage(GENERATION_STEPS[nextStep]);
          }
          return nextStep;
        });
      }, 2000);

      const productImageBase64 = await fileToBase64(productImageFile);
      
      const imagesBase64 = await generateProductShoot(selectedModel.avatarBase64, productImageBase64, productCategory);
      
      const newImages: GeneratedImage[] = imagesBase64.map((img, i) => ({
        id: `img-${Date.now()}-${i}`,
        url: `data:image/png;base64,${img}`,
        prompt: `Generated image ${i+1} for ${productCategory}`,
      }));
      
      setGeneratedImages(newImages);
      setCredits(prev => prev - PRODUCT_SHOOT_COST);
      if (progressInterval) clearInterval(progressInterval);
      setGenerationProgress(GENERATION_STEPS.length);
      setGenerationMessage("Generation Complete!");

    } catch (err) {
      if (progressInterval) clearInterval(progressInterval);
      console.error(err);
      setError(err instanceof Error ? err.message : 'Failed to generate product shoot.');
      setGenerationMessage("Generation Failed.");
    }
  };
  
  const resetShoot = () => {
    setIsGeneratingShoot(false);
    setGeneratedImages([]);
    setProductImageFile(null);
    setProductCategory('');
    setSelectedModel(null);
    setError(null);
    setGenerationProgress(0);
    setGenerationMessage('');
  };

  return (
    <div className="bg-brand-primary text-brand-light min-h-screen font-sans">
      <Header credits={credits} />
      <main className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
        {error && (
            <div className="bg-red-900 border border-red-500 text-red-200 px-4 py-3 rounded relative" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
                <span className="absolute top-0 bottom-0 right-0 px-4 py-3 cursor-pointer" onClick={() => setError(null)}>
                    <svg className="fill-current h-6 w-6 text-red-200" role="button" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><title>Close</title><path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/></svg>
                </span>
            </div>
        )}
        
        {generatedImages.length > 0 || isGeneratingShoot ? (
          <>
            {isGeneratingShoot && !generatedImages.length && (
              <GenerationProgress 
                progress={(generationProgress / GENERATION_STEPS.length) * 100} 
                message={generationMessage} 
              />
            )}
            {generatedImages.length > 0 && (
              <Artboard 
                images={generatedImages}
                onRestart={resetShoot}
              />
            )}
          </>
        ) : (
          <>
            <ModelLibrary 
              models={models}
              onSelectModel={setSelectedModel}
              onNewModelClick={() => setIsConstructorOpen(true)}
              selectedModelId={selectedModel?.id}
            />

            {selectedModel && (
              <ProductUploader
                onImageUpload={setProductImageFile}
                onGenerate={handleGenerateShoot}
                isReady={!!productImageFile && !!productCategory}
                isLoading={isGeneratingShoot}
                onCategoryChange={setProductCategory}
                selectedCategory={productCategory}
              />
            )}
          </>
        )}

        {isConstructorOpen && (
          <ModelConstructor 
            onGenerate={handleGenerateModel}
            onCancel={() => setIsConstructorOpen(false)}
            isLoading={isGeneratingModel}
          />
        )}
      </main>
    </div>
  );
};

export default App;
