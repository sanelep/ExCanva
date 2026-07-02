import React, { useState } from 'react';
import { 
  Undo2, Redo2, Download, Share2, Sparkles, CheckCircle2, 
  RefreshCw, HardDrive, Plus, Info
} from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';

interface NavbarProps {
  onOpenExport: () => void;
  onOpenNewProject: () => void;
  onOpenShare: () => void;
  onOpenShortcuts: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenExport,
  onOpenNewProject,
  onOpenShare,
  onOpenShortcuts
}) => {
  const { 
    activeProject, 
    updateProjectMetadata, 
    saveStatus, 
    undo, 
    redo, 
    history,
    setActiveTool,
    activeTool
  } = useEditorStore();

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(activeProject?.title || 'Untitled Design');

  const handleTitleSubmit = () => {
    setIsEditingTitle(false);
    if (titleInput.trim() && activeProject) {
      updateProjectMetadata({ title: titleInput.trim() });
    } else if (activeProject) {
      setTitleInput(activeProject.title);
    }
  };

  return (
    <header className="h-16 bg-[#181b24] border-b border-gray-800/80 px-4 flex items-center justify-between select-none z-30 relative shadow-md">
      {/* Left section: Logo & Project Name */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-black text-xl tracking-tighter">
            Ex
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-base tracking-tight text-white bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                Express Canvas
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                PRO
              </span>
            </div>
            <div className="flex items-center text-xs text-gray-400 space-x-1.5">
              <HardDrive className="w-3 h-3 text-emerald-400" />
              <span>Local-First IndexedDB</span>
            </div>
          </div>
        </div>

        <div className="h-6 w-px bg-gray-800" />

        {/* Project Title & Dimensions */}
        <div className="flex items-center space-x-3">
          {isEditingTitle ? (
            <input
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={(e) => e.key === 'Enter' && handleTitleSubmit()}
              autoFocus
              className="bg-[#222634] text-white px-2.5 py-1 rounded-lg text-sm border border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 w-56 font-medium"
            />
          ) : (
            <div 
              onClick={() => {
                setTitleInput(activeProject?.title || 'Untitled Design');
                setIsEditingTitle(true);
              }}
              className="group cursor-pointer flex items-center space-x-2 py-1 px-2.5 rounded-lg hover:bg-white/5 transition"
            >
              <span className="font-semibold text-sm text-gray-200 group-hover:text-white transition">
                {activeProject?.title || 'Untitled Design'}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-gray-800 text-gray-400 font-mono">
                {activeProject ? `${activeProject.width} × ${activeProject.height}px` : '1080 × 1080px'}
              </span>
            </div>
          )}

          {/* Auto-save status */}
          <div className="flex items-center space-x-1.5 text-xs">
            {saveStatus === 'saved' && (
              <span className="flex items-center text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                Saved
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="flex items-center text-amber-400 bg-amber-500/10 px-2 py-1 rounded-full border border-amber-500/20 animate-pulse">
                <RefreshCw className="w-3.5 h-3.5 mr-1 animate-spin" />
                Saving...
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <span className="flex items-center text-gray-400 bg-gray-800 px-2 py-1 rounded-full">
                Unsaved changes
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Middle section: Undo / Redo & Shortcuts */}
      <div className="flex items-center space-x-2 bg-[#222634] p-1 rounded-xl border border-gray-800">
        <button
          onClick={undo}
          disabled={history.past.length <= 1}
          title="Undo (Ctrl+Z)"
          className={`p-2 rounded-lg transition flex items-center justify-center ${
            history.past.length <= 1 
              ? 'text-gray-600 cursor-not-allowed' 
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <div className="h-4 w-px bg-gray-700" />
        <button
          onClick={redo}
          disabled={history.future.length === 0}
          title="Redo (Ctrl+Y)"
          className={`p-2 rounded-lg transition flex items-center justify-center ${
            history.future.length === 0 
              ? 'text-gray-600 cursor-not-allowed' 
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Redo2 className="w-4 h-4" />
        </button>
      </div>

      {/* Right section: AI, New, Share, Export */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => setActiveTool('ai')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
            activeTool === 'ai'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-400/50 shadow-lg shadow-purple-500/20'
              : 'bg-purple-500/10 text-purple-300 border-purple-500/30 hover:bg-purple-500/20'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-300 animate-pulse" />
          <span>AI Generator</span>
        </button>

        <button
          onClick={onOpenNewProject}
          className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#222634] hover:bg-[#2c3144] text-gray-200 hover:text-white rounded-xl text-xs font-medium transition border border-gray-700/80"
          title="Create New Canvas (Presets)"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Canvas</span>
        </button>

        <button
          onClick={onOpenShare}
          className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#222634] hover:bg-[#2c3144] text-gray-200 hover:text-white rounded-xl text-xs font-medium transition border border-gray-700/80"
          title="Share & Collaborate"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Share</span>
        </button>

        <button
          onClick={onOpenShortcuts}
          className="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition"
          title="Keyboard Shortcuts Guide"
        >
          <Info className="w-4 h-4" />
        </button>

        <button
          onClick={onOpenExport}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-sm font-semibold transition shadow-lg shadow-indigo-600/30 transform active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span>Export PNG / SVG</span>
        </button>
      </div>
    </header>
  );
};
