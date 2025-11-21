import React from 'react';
import { Wallpaper } from '../types';

interface WallpaperGridProps {
  wallpapers: Wallpaper[];
  loadingCount: number;
  onSelect: (wallpaper: Wallpaper) => void;
}

export const WallpaperGrid: React.FC<WallpaperGridProps> = ({ wallpapers, loadingCount, onSelect }) => {
  return (
    <div className="w-full max-w-md mx-auto mt-8 grid grid-cols-2 gap-4">
      {/* Render existing wallpapers */}
      {wallpapers.map((wp) => (
        <div 
          key={wp.id} 
          className="relative aspect-[9/16] rounded-2xl overflow-hidden shadow-lg cursor-pointer group touch-manipulation"
          onClick={() => onSelect(wp)}
        >
          <img 
            src={wp.url} 
            alt={wp.prompt} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
             <span className="text-xs text-white font-medium truncate">{wp.prompt}</span>
          </div>
        </div>
      ))}

      {/* Render loading skeletons */}
      {Array.from({ length: loadingCount }).map((_, idx) => (
        <div 
          key={`skeleton-${idx}`} 
          className="relative aspect-[9/16] rounded-2xl bg-slate-800 overflow-hidden animate-pulse flex flex-col items-center justify-center"
        >
          <div className="w-8 h-8 text-slate-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
          </div>
          <span className="text-xs text-slate-500 mt-2 font-medium">생성 중...</span>
        </div>
      ))}
    </div>
  );
};