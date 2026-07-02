import React from 'react';
import { ZoomIn, ZoomOut, Maximize, Grid, Magnet, Keyboard } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';

interface ZoomBarProps {
  onOpenShortcuts: () => void;
}

export const ZoomBar: React.FC<ZoomBarProps> = ({ onOpenShortcuts }) => {
  const { zoom, setZoom, gridEnabled, toggleGrid, snapEnabled, toggleSnap } = useEditorStore();

  const percentage = Math.round(zoom * 100);

  const handleZoomIn = () => setZoom(zoom + 0.1);
  const handleZoomOut = () => setZoom(zoom - 0.1);
  const handleFitScreen = () => setZoom(1);

  return (
    <div className="absolute bottom-4 right-6 bg-[#181b24]/95 backdrop-blur-md border border-gray-700/80 rounded-2xl px-3 py-1.5 flex items-center space-x-3 shadow-2xl select-none z-20">
      {/* Grid & Snap Controls */}
      <div className="flex items-center space-x-1">
        <button
          onClick={toggleGrid}
          className={`p-1.5 rounded-xl transition flex items-center space-x-1 text-xs ${
            gridEnabled 
              ? 'bg-indigo-600 text-white shadow-sm' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
          title="Toggle Grid Guidelines"
        >
          <Grid className="w-4 h-4" />
          <span className="hidden sm:inline text-[11px] font-medium">Grid</span>
        </button>

        <button
          onClick={toggleSnap}
          className={`p-1.5 rounded-xl transition flex items-center space-x-1 text-xs ${
            snapEnabled 
              ? 'bg-purple-600 text-white shadow-sm' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
          title="Toggle Snap to Center Guidelines"
        >
          <Magnet className="w-4 h-4" />
          <span className="hidden sm:inline text-[11px] font-medium">Snap</span>
        </button>
      </div>

      <div className="h-5 w-px bg-gray-700" />

      {/* Zoom Controls */}
      <div className="flex items-center space-x-1.5">
        <button
          onClick={handleZoomOut}
          disabled={zoom <= 0.2}
          className="p-1.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition disabled:opacity-30"
          title="Zoom Out (-)"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          onClick={handleFitScreen}
          className="px-2.5 py-1 bg-[#222634] hover:bg-[#2c3144] text-white rounded-lg font-mono text-xs font-semibold border border-gray-700/80 transition"
          title="Reset to 100%"
        >
          {percentage}%
        </button>

        <button
          onClick={handleZoomIn}
          disabled={zoom >= 3}
          className="p-1.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition disabled:opacity-30"
          title="Zoom In (+)"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <button
          onClick={handleFitScreen}
          className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition"
          title="Fit to Screen"
        >
          <Maximize className="w-4 h-4" />
        </button>
      </div>

      <div className="h-5 w-px bg-gray-700" />

      {/* Keyboard Shortcuts button */}
      <button
        onClick={onOpenShortcuts}
        className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition"
        title="Keyboard Shortcuts"
      >
        <Keyboard className="w-4 h-4" />
      </button>
    </div>
  );
};
