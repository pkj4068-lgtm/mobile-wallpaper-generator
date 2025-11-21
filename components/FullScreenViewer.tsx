import React from 'react';
import { Wallpaper } from '../types';
import { Button } from './Button';

interface FullScreenViewerProps {
  wallpaper: Wallpaper | null;
  onClose: () => void;
  onRemix: (prompt: string) => void;
}

export const FullScreenViewer: React.FC<FullScreenViewerProps> = ({ wallpaper, onClose, onRemix }) => {
  if (!wallpaper) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = wallpaper.url;
    link.download = `moodwall-${wallpaper.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleRemixClick = () => {
    onRemix(wallpaper.prompt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in duration-200">
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Image Container */}
      <div className="w-full h-full max-w-sm md:max-w-md p-6 flex flex-col">
        <div className="flex-1 flex items-center justify-center relative">
           <img 
             src={wallpaper.url} 
             alt={wallpaper.prompt} 
             className="max-h-full w-auto rounded-2xl shadow-2xl object-contain"
           />
        </div>
        
        {/* Actions Panel */}
        <div className="mt-6 space-y-3 w-full">
            <p className="text-slate-400 text-sm text-center line-clamp-2 px-4 mb-4">
                "{wallpaper.prompt}"
            </p>
            <div className="flex gap-3">
                <Button 
                    variant="secondary" 
                    className="flex-1" 
                    onClick={handleRemixClick}
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                        </svg>
                    }
                >
                    Remix
                </Button>
                <Button 
                    variant="primary" 
                    className="flex-1" 
                    onClick={handleDownload}
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                        </svg>
                    }
                >
                    다운로드
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
};