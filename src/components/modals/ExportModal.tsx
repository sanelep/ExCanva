import React, { useState } from 'react';
import { X, Download, Check, Sparkles, Image, FileCode, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useEditorStore } from '../../store/useEditorStore';
import { exportCanvas } from '../../utils/canvasHelpers';
import { ExportOptions } from '../../types/editor';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const { canvas, activeProject } = useEditorStore();

  const [format, setFormat] = useState<'png' | 'jpeg' | 'svg' | 'json'>('png');
  const [multiplier, setMultiplier] = useState<1 | 2 | 3 | 4>(2); // Default 2x high res
  const [quality, setQuality] = useState<number>(0.95);
  const [transparentBg, setTransparentBg] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string>(activeProject?.title || 'my_design');
  const [isExporting, setIsExporting] = useState<boolean>(false);

  if (!isOpen || !canvas) return null;

  const baseWidth = activeProject?.width || 1080;
  const baseHeight = activeProject?.height || 1080;
  const exportWidth = baseWidth * multiplier;
  const exportHeight = baseHeight * multiplier;

  const handleExport = () => {
    setIsExporting(true);

    const options: ExportOptions = {
      format,
      multiplier,
      quality,
      transparentBackground: transparentBg,
      fileName: fileName.trim() || 'design'
    };

    try {
      exportCanvas(canvas, options, activeProject?.backgroundColor || '#18181b');

      // Celebrate with confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366F1', '#8B5CF6', '#EC4899', '#38BDF8', '#F59E0B']
      });

      setTimeout(() => {
        setIsExporting(false);
        onClose();
      }, 1000);
    } catch (e) {
      console.error('Export error:', e);
      setIsExporting(false);
      alert('Export failed. Please check if any external image lacks CORS permissions.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none animate-fadeIn">
      <div className="bg-[#181b24] border border-gray-700/80 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-[#1c202b]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Export Design</h3>
              <p className="text-xs text-gray-400">Download your canvas composition</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {/* File Name */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
              File Name
            </label>
            <input
              type="text"
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="Enter file name..."
              className="w-full bg-[#222634] text-white px-4 py-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500 font-medium text-sm transition"
            />
          </div>

          {/* Format Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
              File Format
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'png', label: 'PNG', desc: 'High Res & Transparency', icon: Image },
                { id: 'jpeg', label: 'JPG', desc: 'Small File Size', icon: Image },
                { id: 'svg', label: 'SVG', desc: 'Scalable Vector', icon: FileCode },
                { id: 'json', label: 'JSON', desc: 'Raw Canvas Data', icon: FileText }
              ].map((fmt) => {
                const Icon = fmt.icon;
                const isSelected = format === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    onClick={() => setFormat(fmt.id as any)}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center space-y-1 transition text-center ${
                      isSelected
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-sm'
                        : 'bg-[#222634] border-gray-700/80 text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-indigo-400' : 'text-gray-500'}`} />
                    <span className="font-bold text-xs uppercase">{fmt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scale Multiplier (only for PNG/JPEG) */}
          {['png', 'jpeg'].includes(format) && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Resolution Multiplier
                </label>
                <span className="text-xs font-mono bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">
                  {exportWidth} × {exportHeight} px
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { mult: 1, label: '1x Standard', desc: '100% Size' },
                  { mult: 2, label: '2x High Res', desc: 'Recommended' },
                  { mult: 3, label: '3x Ultra HD', desc: 'Print Quality' },
                  { mult: 4, label: '4x Max Print', desc: 'Maximum Scale' }
                ].map((item) => (
                  <button
                    key={item.mult}
                    onClick={() => setMultiplier(item.mult as any)}
                    className={`p-2.5 rounded-xl border text-center transition ${
                      multiplier === item.mult
                        ? 'bg-purple-600/20 border-purple-500 text-white'
                        : 'bg-[#222634] border-gray-700/80 text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    <span className="font-bold text-xs block">{item.label}</span>
                    <span className="text-[10px] text-gray-500 block">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Transparent Background (PNG only) */}
          {format === 'png' && (
            <div 
              onClick={() => setTransparentBg(!transparentBg)}
              className="p-3 bg-[#222634] rounded-xl border border-gray-700/80 flex items-center justify-between cursor-pointer hover:border-gray-500 transition"
            >
              <div>
                <span className="font-semibold text-xs text-gray-200 block">Transparent Background</span>
                <span className="text-[11px] text-gray-400 block">Remove canvas background color in PNG output</span>
              </div>
              <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                transparentBg ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-gray-600'
              }`}>
                {transparentBg && <Check className="w-3.5 h-3.5" />}
              </div>
            </div>
          )}

          {/* JPEG Quality Slider */}
          {format === 'jpeg' && (
            <div className="space-y-2 bg-[#222634] p-3 rounded-xl border border-gray-700/80">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-gray-200">Image Quality</span>
                <span className="font-mono text-indigo-400">{Math.round(quality * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>
          )}

          {/* Resolution summary box */}
          <div className="bg-[#1c202b] p-4 rounded-2xl border border-gray-800 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 text-gray-300">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Final Output Summary:</span>
            </div>
            <span className="font-mono font-bold text-indigo-400">
              {format === 'svg' ? 'Scalable Vector' : format === 'json' ? 'Raw Data (.json)' : `${exportWidth} × ${exportHeight} px • ${format.toUpperCase()}`}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-800 bg-[#1c202b] flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#222634] hover:bg-[#2c3144] text-gray-300 hover:text-white font-medium text-sm transition border border-gray-700"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Exporting...' : `Download ${format.toUpperCase()}`}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
