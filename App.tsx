
import React, { useState, useCallback, useMemo } from 'react';
import { UseCase } from './types';
import { USE_CASES } from './constants';
import { editImage } from './services/geminiService';
import { Header } from './components/Header';
import { UseCaseSelector } from './components/UseCaseSelector';
import { ImageProcessor } from './components/ImageProcessor';
import { ResultDisplay } from './components/ResultDisplay';

export default function App() {
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase | null>(null);
  const [prompt, setPrompt] = useState('');
  const [originalImageFiles, setOriginalImageFiles] = useState<File[]>([]);
  const [originalImageBase64s, setOriginalImageBase64s] = useState<string[]>([]);
  
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUseCaseSelect = useCallback((useCase: UseCase) => {
    setSelectedUseCase(useCase);
    setPrompt(useCase.prompt);
    setOriginalImageFiles([]);
    setOriginalImageBase64s([]);
    setGeneratedImage(null);
    setGeneratedText(null);
    setError(null);
  }, []);

  const handleImageUpload = useCallback((files: File[], base64s: string[]) => {
    setOriginalImageFiles(files);
    setOriginalImageBase64s(base64s);
    // Clear previous results when a new image is uploaded
    setGeneratedImage(null);
    setGeneratedText(null);
    setError(null);
  }, []);
  
  const handleGenerate = useCallback(async () => {
    if (originalImageFiles.length === 0 || !prompt) {
      setError("Please select a use case, upload at least one image, and ensure the prompt is not empty.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setGeneratedText(null);

    try {
      const images = originalImageFiles.map((file, i) => ({
        mimeType: file.type,
        base64Data: originalImageBase64s[i].split(',')[1] // remove data:mime/type;base64, prefix
      }));

      const result = await editImage(images, prompt);
      
      if (result.image) {
        // Assume the mime type of the output is the same as the first input image
        const mimeType = originalImageFiles[0]?.type || 'image/png';
        setGeneratedImage(`data:${mimeType};base64,${result.image}`);
      }
      if (result.text) {
        setGeneratedText(result.text);
      }
      if (!result.image && !result.text) {
        setError("The model did not return an image or text. Please try a different prompt or image.");
      }

    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImageFiles, originalImageBase64s, prompt]);

  const useCaseCategories = useMemo(() => {
    const categories = USE_CASES.reduce((acc, useCase) => {
      (acc[useCase.category] = acc[useCase.category] || []).push(useCase);
      return acc;
    }, {} as Record<string, UseCase[]>);
    return Object.entries(categories);
  }, []);

  return (
    <div className="bg-slate-900 text-slate-200 min-h-screen font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="flex flex-col space-y-6">
            <UseCaseSelector
              categories={useCaseCategories}
              selectedUseCase={selectedUseCase}
              onSelect={handleUseCaseSelect}
            />
          </div>

          <div className="flex flex-col space-y-6">
             <ImageProcessor
                selectedUseCase={selectedUseCase}
                prompt={prompt}
                onPromptChange={setPrompt}
                onImageUpload={handleImageUpload}
                onGenerate={handleGenerate}
                isLoading={isLoading}
              />
            <ResultDisplay
              originalImages={originalImageBase64s}
              generatedImage={generatedImage}
              generatedText={generatedText}
              isLoading={isLoading}
              error={error}
              hasRun={generatedImage !== null || generatedText !== null || isLoading || error !== null}
            />
          </div>

        </div>
      </main>
    </div>
  );
}
