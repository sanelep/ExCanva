import React from 'react';
import { X, Keyboard, Command } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl / ⌘ + Z', desc: 'Undo last action' },
    { key: 'Ctrl / ⌘ + Y', desc: 'Redo previously undone action' },
    { key: 'Ctrl / ⌘ + Shift + Z', desc: 'Redo (Alternative shortcut)' },
    { key: 'Delete / Backspace', desc: 'Delete currently selected element' },
    { key: 'Arrow Keys', desc: 'Nudge element by 1 pixel' },
    { key: 'Shift + Arrow Keys', desc: 'Fast nudge element by 10 pixels' },
    { key: 'Click & Drag', desc: 'Select or multi-select elements' },
    { key: 'Drag & Drop File', desc: 'Upload image from your computer onto canvas' }
  ];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none animate-fadeIn">
      <div className="bg-[#181b24] border border-gray-700/80 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-[#1c202b]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Keyboard Shortcuts</h3>
              <p className="text-xs text-gray-400">Boost your workflow speed with hotkeys</p>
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
        <div className="p-6 space-y-3 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {shortcuts.map((sc, idx) => (
            <div
              key={idx}
              className="p-3 bg-[#222634] rounded-xl border border-gray-700/80 flex items-center justify-between text-xs"
            >
              <span className="text-gray-300 font-medium">{sc.desc}</span>
              <kbd className="px-2.5 py-1 bg-[#181b24] border border-gray-600 rounded-lg font-mono text-indigo-400 font-bold shadow-inner">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-800 bg-[#1c202b] flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center space-x-1.5">
            <Command className="w-4 h-4 text-indigo-400" />
            <span>Works seamlessly on Mac and Windows</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};
