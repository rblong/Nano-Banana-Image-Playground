
import React from 'react';

interface ResultDisplayProps {
  originalImages: string[] | null;
  generatedImage: string | null;
  generatedText: string | null;
  isLoading: boolean;
  error: string | null;
  hasRun: boolean;
}

const Loader: React.FC = () => (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
        <svg className="animate-spin h-10 w-10 text-sky-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-slate-400">Nano Banana is thinking...</p>
        <p className="text-xs text-slate-500">Image generation can take a moment.</p>
    </div>
);

const ImageCard: React.FC<{ src: string | null; title: string }> = ({ src, title }) => (
    <div className="w-full">
        <h3 className="text-sm font-semibold text-center mb-2 text-slate-400">{title}</h3>
        <div className="aspect-square bg-slate-900/50 rounded-lg flex items-center justify-center overflow-hidden border border-slate-700">
            {src ? (
                 <img src={src} alt={title} className="w-full h-full object-contain" />
            ) : (
                <div className="text-slate-600">No Image</div>
            )}
        </div>
    </div>
);

const OriginalImagesDisplay: React.FC<{ images: string[] }> = ({ images }) => {
    if (images.length === 0) return null;
    if (images.length === 1) {
        return <ImageCard src={images[0]} title="Original" />;
    }
    return (
        <div className="w-full">
            <h3 className="text-sm font-semibold text-center mb-2 text-slate-400">Originals ({images.length})</h3>
            <div className="grid grid-cols-2 gap-2 bg-slate-900/50 p-2 rounded-lg border border-slate-700 max-h-96 overflow-y-auto">
                {images.map((src, index) => (
                    <div key={`${src.substring(0,20)}-${index}`} className="aspect-square">
                        <img src={src} alt={`Original ${index + 1}`} className="w-full h-full object-cover rounded-md" />
                    </div>
                ))}
            </div>
        </div>
    );
};


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImages, generatedImage, generatedText, isLoading, error, hasRun }) => {
  if (!hasRun) {
      return (
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 text-center text-slate-500 h-full flex flex-col items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 mb-4"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              <p className="font-semibold">Your generated image will appear here.</p>
              <p className="text-sm">Complete the steps to see the magic.</p>
          </div>
      );
  }
    
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
      <h2 className="text-xl font-semibold mb-4 text-white">Result</h2>
      {isLoading && <Loader />}
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-300 p-4 rounded-md text-sm">
          <p className="font-bold mb-1">An error occurred</p>
          <p>{error}</p>
        </div>
      )}
      {!isLoading && !error && (
        <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {originalImages && <OriginalImagesDisplay images={originalImages} />}
                <ImageCard src={generatedImage} title="Generated" />
            </div>
            {generatedText && (
                <div>
                    <h3 className="text-sm font-semibold mb-2 text-slate-400">Model's Note</h3>
                    <div className="bg-slate-900/50 p-3 rounded-md text-sm text-slate-300 border border-slate-700">
                        <p>{generatedText}</p>
                    </div>
                </div>
            )}
        </div>
      )}
    </div>
  );
};
