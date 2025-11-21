export interface Wallpaper {
  id: string;
  url: string;
  prompt: string;
  createdAt: number;
}

export interface GenerationState {
  isGenerating: boolean;
  progress: number; // 0 to 4 representing completed images
}

export type AspectRatio = "9:16";
