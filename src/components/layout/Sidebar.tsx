import React from 'react';
import { 
  Layout, Type, Square, Image as ImageIcon, Smile, 
  Palette, Layers, Sparkles, FolderOpen 
} from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';
import { ActiveTool } from '../../types/editor';

interface ToolItem {
  id: ActiveTool;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const TOOLS: ToolItem[] = [
  { id: 'templates', label: 'Templates', icon: Layout },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'shape', label: 'Shapes', icon: Square },
  { id: 'image', label: 'Photos', icon: ImageIcon },
  { id: 'icons', label: 'Stickers', icon: Smile },
  { id: 'background', label: 'Background', icon: Palette },
  { id: 'layers', label: 'Layers', icon: Layers },
  { id: 'ai', label: 'AI Studio', icon: Sparkles, badge: 'AI' },
  { id: 'projects', label: 'Projects', icon: FolderOpen }
];

export const Sidebar: React.FC = () => {
  const { activeTool, setActiveTool, layers } = useEditorStore();

  return (
    <nav className="w-20 bg-[#14161f] border-r border-gray-800/80 flex flex-col items-center py-4 space-y-2 select-none z-20 shrink-0">
      {TOOLS.map((tool) => {
        const Icon = tool.icon;
        const isActive = activeTool === tool.id;

        return (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className={`group relative w-14 py-3 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 ${
              isActive
                ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-105 font-semibold'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 mb-1.5 transition-transform group-hover:scale-110 ${
                isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'
              }`} />
              
              {/* Badge for AI or Layer count */}
              {tool.badge && (
                <span className="absolute -top-2 -right-3.5 bg-gradient-to-r from-pink-500 to-purple-500 text-[9px] font-black text-white px-1 py-0.5 rounded-full uppercase tracking-tighter shadow">
                  {tool.badge}
                </span>
              )}
              {tool.id === 'layers' && layers.length > 0 && (
                <span className="absolute -top-1 -right-3 bg-indigo-500 text-[10px] font-bold text-white w-4 h-4 rounded-full flex items-center justify-center">
                  {layers.length}
                </span>
              )}
            </div>

            <span className={`text-[11px] tracking-tight ${
              isActive ? 'text-white font-medium' : 'text-gray-400 group-hover:text-gray-300'
            }`}>
              {tool.label}
            </span>

            {/* Left accent bar when active */}
            {isActive && (
              <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r-full" />
            )}
          </button>
        );
      })}
    </nav>
  );
};
