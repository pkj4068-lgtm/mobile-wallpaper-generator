import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { WallpaperGrid } from './components/WallpaperGrid';
import { FullScreenViewer } from './components/FullScreenViewer';
import { generateSingleWallpaper } from './services/geminiService';
import { Wallpaper } from './types';

const App: React.FC = () => {
  const [wallpapers, setWallpapers] = useState<Wallpaper[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingCount, setLoadingCount] = useState(0);
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
  const [promptValue, setPromptValue] = useState('');

  const handleGenerate = useCallback(async (prompt: string) => {
    setIsGenerating(true);
    setPromptValue(prompt);
    
    // Clear previous results or append? 
    // For a clear "new session" feel, let's clear previous ones, 
    // or we could prepend. Let's Prepend to keep history but focus on new.
    // Actually, UI looks best if we show just the 4 new ones or top of list.
    // Let's prepend.
    
    setLoadingCount(4);
    
    // We want to generate 4 variations. 
    // We launch 4 parallel requests.
    const requests = Array(4).fill(prompt).map(async (p, index) => {
        try {
            const url = await generateSingleWallpaper(p);
            const newWallpaper: Wallpaper = {
                id: `${Date.now()}-${index}-${Math.random().toString(36).substr(2, 9)}`,
                url,
                prompt: p,
                createdAt: Date.now(),
            };
            
            // Add to state as soon as one finishes
            setWallpapers(prev => [newWallpaper, ...prev]);
        } catch (e) {
            console.error("Failed to generate one variation", e);
            // Optional: Handle error toast
        } finally {
            setLoadingCount(prev => Math.max(0, prev - 1));
        }
    });

    try {
        await Promise.all(requests);
    } catch (error) {
        console.error("Global generation error", error);
    } finally {
        setIsGenerating(false);
    }
  }, []);

  const handleRemix = (prompt: string) => {
    setPromptValue(prompt);
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      <Header />
      
      <main className="px-4 pt-6 max-w-md mx-auto flex flex-col">
        <div className="mb-6 text-center space-y-2">
            <h2 className="text-2xl font-bold text-white">
                당신의 분위기를<br />배경화면으로 만들어보세요
            </h2>
            <p className="text-slate-400 text-sm">
                설명만 하면 AI가 4가지 스타일을 제안합니다.
            </p>
        </div>

        <PromptInput 
            onGenerate={handleGenerate} 
            isGenerating={isGenerating} 
            initialPrompt={promptValue}
        />

        <WallpaperGrid 
            wallpapers={wallpapers} 
            loadingCount={loadingCount}
            onSelect={setSelectedWallpaper}
        />

        {/* Empty State */}
        {!isGenerating && wallpapers.length === 0 && (
            <div className="mt-12 text-center text-slate-600">
                <p>아직 생성된 배경화면이 없습니다.</p>
                <p className="text-sm mt-1">위 입력창에 원하는 느낌을 적어보세요.</p>
            </div>
        )}
      </main>

      <FullScreenViewer 
        wallpaper={selectedWallpaper} 
        onClose={() => setSelectedWallpaper(null)}
        onRemix={handleRemix}
      />
    </div>
  );
};

export default App;