import React, { useState } from 'react';
import { X, Plus, Layout, Smartphone, Video, Globe, Share2, FileText, CreditCard } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';
import { PRESET_DIMENSIONS } from '../../data/presets';

interface ProjectManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectManagerModal: React.FC<ProjectManagerModalProps> = ({ isOpen, onClose }) => {
  const { createNewDesign, canvas, syncLayers, pushHistory } = useEditorStore();

  const [title, setTitle] = useState('New Custom Design');
  const [width, setWidth] = useState(1080);
  const [height, setHeight] = useState(1080);
  const [bgColor, setBgColor] = useState('#18181b');
  const [selectedPresetId, setSelectedPresetId] = useState('insta-sq');

  if (!isOpen) return null;

  const handleSelectPreset = (p: typeof PRESET_DIMENSIONS[0]) => {
    setSelectedPresetId(p.id);
    setTitle(p.name);
    setWidth(p.width);
    setHeight(p.height);
  };

  const handleCreate = async () => {
    await createNewDesign(title.trim() || 'Untitled Design', width, height, bgColor);
    if (canvas) {
      canvas.clear();
      canvas.setDimensions({ width, height });
      canvas.backgroundColor = bgColor;
      canvas.requestRenderAll();
      syncLayers();
      pushHistory();
    }
    onClose();
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-indigo-400" />;
      case 'Youtube': return <Video className="w-5 h-5 text-rose-500" />;
      case 'Twitter': return <Globe className="w-5 h-5 text-sky-400" />;
      case 'Facebook': return <Share2 className="w-5 h-5 text-blue-500" />;
      case 'FileText': return <FileText className="w-5 h-5 text-emerald-400" />;
      case 'CreditCard': return <CreditCard className="w-5 h-5 text-purple-400" />;
      default: return <Layout className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none animate-fadeIn">
      <div className="bg-[#181b24] border border-gray-700/80 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-[#1c202b]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Create New Canvas</h3>
              <p className="text-xs text-gray-400">Choose a standard size preset or enter custom dimensions</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {/* Left: Preset Selector */}
          <div className="md:col-span-7 space-y-3">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
              Standard Presets
            </label>
            <div className="grid grid-cols-1 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {PRESET_DIMENSIONS.map((p) => {
                const isSelected = selectedPresetId === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => handleSelectPreset(p)}
                    className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                      isSelected
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-[#222634] border-gray-700/80 text-gray-300 hover:bg-[#2c3144]'
                    }`}
                  >
                    <div className="flex items-center space-x-3 truncate">
                      <div className="p-2 rounded-lg bg-[#181b24] border border-gray-800 shrink-0">
                        {getIcon(p.iconName)}
                      </div>
                      <div className="truncate">
                        <span className="font-bold text-xs block truncate">{p.name}</span>
                        <span className="text-[10px] text-gray-400 block">{p.description}</span>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-indigo-400 shrink-0 ml-2">
                      {p.width}×{p.height}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Custom Settings */}
          <div className="md:col-span-5 space-y-4 bg-[#222634] p-4 rounded-2xl border border-gray-700/80">
            <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-wider border-b border-gray-700 pb-2">
              Canvas Configuration
            </h4>

            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-400">Design Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Design Title"
                className="w-full bg-[#181b24] text-white px-3 py-2 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500 text-xs font-medium"
              />
            </div>

            {/* Width & Height */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-400">Width (px)</label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => {
                    setWidth(Number(e.target.value));
                    setSelectedPresetId('custom');
                  }}
                  className="w-full bg-[#181b24] text-white px-3 py-2 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500 text-xs font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-gray-400">Height (px)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => {
                    setHeight(Number(e.target.value));
                    setSelectedPresetId('custom');
                  }}
                  className="w-full bg-[#181b24] text-white px-3 py-2 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500 text-xs font-mono"
                />
              </div>
            </div>

            {/* Background Color */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-gray-400">Background Color</label>
              <div className="flex items-center space-x-2 bg-[#181b24] p-2 rounded-xl border border-gray-700">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="bg-transparent text-white text-xs font-mono focus:outline-none w-24"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleCreate}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/25 transition text-sm flex items-center justify-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Launch New Canvas</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
