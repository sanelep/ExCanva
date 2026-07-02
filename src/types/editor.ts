export type ActiveTool = 
  | 'select' 
  | 'text' 
  | 'shape' 
  | 'image' 
  | 'icons' 
  | 'background' 
  | 'templates' 
  | 'layers' 
  | 'ai' 
  | 'projects';

export interface CanvasDimensions {
  width: number;
  height: number;
  name: string;
}

export interface PresetDimension {
  id: string;
  name: string;
  width: number;
  height: number;
  category: 'Social' | 'Marketing' | 'Print' | 'Custom';
  iconName: string;
  description: string;
}

export interface DesignProject {
  id: string;
  title: string;
  width: number;
  height: number;
  backgroundColor: string;
  canvasJson: string; // Serialized Fabric.js JSON
  thumbnail?: string; // DataURL preview
  createdAt: number;
  updatedAt: number;
  tags?: string[];
}

export interface LayerItem {
  id: string;
  name: string;
  type: 'text' | 'rect' | 'circle' | 'triangle' | 'polygon' | 'image' | 'path' | 'group' | 'other';
  visible: boolean;
  locked: boolean;
  opacity: number;
  zIndex: number;
}

export interface TemplateItem {
  id: string;
  title: string;
  category: string;
  width: number;
  height: number;
  thumbnail: string;
  backgroundColor: string;
  elements: Array<{
    type: string;
    options: Record<string, any>;
  }>;
}

export interface StickerItem {
  id: string;
  name: string;
  category: 'Emojis' | 'Badges' | 'Abstract' | 'Arrows' | 'Banners' | 'Icons';
  svg?: string;
  url?: string;
}

export interface StockImageItem {
  id: string;
  title: string;
  author: string;
  url: string;
  thumb: string;
  category: 'Nature' | 'Abstract' | 'Technology' | 'Business' | 'Texture' | 'People';
}

export interface ExportOptions {
  format: 'png' | 'jpeg' | 'svg' | 'pdf' | 'json';
  multiplier: 1 | 2 | 3 | 4; // High resolution multiplier
  quality: number; // 0.1 to 1.0 for JPEG
  transparentBackground: boolean;
  fileName: string;
}

export interface HistoryState {
  past: string[]; // Serialized canvas states
  future: string[];
}
