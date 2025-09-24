
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { UseCase } from '../types';

interface ImageProcessorProps {
    selectedUseCase: UseCase | null;
    prompt: string;
    onPromptChange: (value: string) => void;
    onImageUpload: (files: File[], base64s: string[]) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

const StepNumber: React.FC<{ number: string }> = ({ number }) => (
    <div className="absolute -left-4 -top-3 flex items-center justify-center w-8 h-8 bg-sky-500 rounded-full text-white font-bold text-sm border-4 border-slate-900">
        {number}
    </div>
);

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-slate-500 mb-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
);

const RemoveIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
);


export const ImageProcessor: React.FC<ImageProcessorProps> = ({ selectedUseCase, prompt, onPromptChange, onImageUpload, onGenerate, isLoading }) => {
    const [files, setFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setFiles([]);
        setPreviews([]);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }, [selectedUseCase]);


    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = event.target.files;
        if (!selectedFiles) return;

        let newFiles = Array.from(selectedFiles);
        const updatedFiles = selectedUseCase?.multiImage ? [...files, ...newFiles] : (newFiles.length > 0 ? [newFiles[0]] : []);

        if (updatedFiles.length === 0) return;

        const newPreviewsPromises = newFiles.map(file => {
            return new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        });

        Promise.all(newPreviewsPromises).then(newBase64s => {
            const updatedPreviews = selectedUseCase?.multiImage ? [...previews, ...newBase64s] : (newBase64s.length > 0 ? [newBase64s[0]] : []);
            setFiles(updatedFiles);
            setPreviews(updatedPreviews);
            onImageUpload(updatedFiles, updatedPreviews);
        });
    };
    
    const handleRemoveImage = (indexToRemove: number) => {
        const updatedFiles = files.filter((_, index) => index !== indexToRemove);
        const updatedPreviews = previews.filter((_, index) => index !== indexToRemove);
        setFiles(updatedFiles);
        setPreviews(updatedPreviews);
        onImageUpload(updatedFiles, updatedPreviews);
    };

    const handleAreaClick = () => {
        fileInputRef.current?.click();
    };

    const isGenerateDisabled = !selectedUseCase || files.length === 0 || isLoading;

    return (
        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 relative space-y-6">
            <StepNumber number="2" />
            <h2 className="text-xl font-semibold text-white">Upload Image & Prompt</h2>

            <div>
                <div 
                    className="bg-slate-900/50 border-2 border-dashed border-slate-600 rounded-lg p-6 text-center cursor-pointer hover:border-sky-500 hover:bg-slate-800/50 transition-colors"
                    onClick={handleAreaClick}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept="image/png, image/jpeg, image/webp"
                        multiple={selectedUseCase?.multiImage}
                        key={selectedUseCase?.id || 'file-input'}
                    />
                    {!selectedUseCase?.multiImage && previews.length > 0 ? (
                        <img src={previews[0]} alt="Preview" className="max-h-48 mx-auto rounded-md" />
                    ) : (
                        <div className="flex flex-col items-center">
                            <UploadIcon />
                            <p className="text-slate-400">{selectedUseCase?.multiImage ? 'Click to upload or drag & drop images' : 'Click to upload or drag & drop an image'}</p>
                            <p className="text-xs text-slate-500">PNG, JPG, WEBP</p>
                        </div>
                    )}
                </div>

                {selectedUseCase?.multiImage && previews.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                        {previews.map((src, index) => (
                            <div key={`${src.substring(0, 20)}-${index}`} className="relative aspect-square group">
                                <img src={src} alt={`Preview ${index + 1}`} className="w-full h-full object-cover rounded-md" />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
                                    <button 
                                      onClick={() => handleRemoveImage(index)} 
                                      className="bg-red-600/80 hover:bg-red-500 rounded-full p-1.5 leading-none" 
                                      aria-label={`Remove image ${index + 1}`}
                                    >
                                        <RemoveIcon />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">Prompt</label>
                <textarea
                    id="prompt"
                    rows={3}
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-md p-3 text-sm text-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition disabled:opacity-50"
                    value={prompt}
                    onChange={(e) => onPromptChange(e.target.value)}
                    placeholder="Select a playbook to see a default prompt..."
                    disabled={!selectedUseCase}
                />
            </div>
            
            <button
                onClick={onGenerate}
                disabled={isGenerateDisabled}
                className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:text-slate-400 transition-all duration-200 flex items-center justify-center"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : 'Generate Magic'}
            </button>
        </div>
    );
};
