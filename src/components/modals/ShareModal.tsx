import React, { useState } from 'react';
import { X, Share2, Copy, Check, Globe, Lock, Code } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  const { activeProject } = useEditorStore();
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [accessType, setAccessType] = useState<'public' | 'private'>('public');

  if (!isOpen) return null;

  const shareUrl = `https://express-canvas.app/design/${activeProject?.id || 'demo'}`;
  const embedCode = `<iframe src="${shareUrl}/embed" width="${activeProject?.width || 1080}" height="${activeProject?.height || 1080}" frameborder="0" allowfullscreen></iframe>`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopiedEmbed(true);
    setTimeout(() => setCopiedEmbed(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none animate-fadeIn">
      <div className="bg-[#181b24] border border-gray-700/80 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-[#1c202b]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Share & Collaborate</h3>
              <p className="text-xs text-gray-400">Share your project with team members or embed on the web</p>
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
        <div className="p-6 space-y-6">
          {/* Access Permissions */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
              Access Permission
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setAccessType('public')}
                className={`p-3 rounded-xl border flex items-center space-x-3 transition text-left ${
                  accessType === 'public'
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-[#222634] border-gray-700/80 text-gray-400'
                }`}
              >
                <Globe className={`w-5 h-5 ${accessType === 'public' ? 'text-indigo-400' : 'text-gray-500'}`} />
                <div>
                  <span className="font-bold text-xs block text-white">Anyone with Link</span>
                  <span className="text-[10px] text-gray-400">Can view & edit copy</span>
                </div>
              </button>

              <button
                onClick={() => setAccessType('private')}
                className={`p-3 rounded-xl border flex items-center space-x-3 transition text-left ${
                  accessType === 'private'
                    ? 'bg-indigo-600/20 border-indigo-500 text-white'
                    : 'bg-[#222634] border-gray-700/80 text-gray-400'
                }`}
              >
                <Lock className={`w-5 h-5 ${accessType === 'private' ? 'text-indigo-400' : 'text-gray-500'}`} />
                <div>
                  <span className="font-bold text-xs block text-white">Private Only</span>
                  <span className="text-[10px] text-gray-400">Restricted access</span>
                </div>
              </button>
            </div>
          </div>

          {/* Share Link */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
              Public Collaboration Link
            </label>
            <div className="flex items-center space-x-2 bg-[#222634] p-1.5 rounded-xl border border-gray-700">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="bg-transparent text-gray-300 text-xs px-3 py-1 flex-1 focus:outline-none font-mono truncate"
              />
              <button
                onClick={handleCopyLink}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition ${
                  copiedLink ? 'bg-emerald-600 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Embed Snippet */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider flex items-center space-x-1">
              <Code className="w-3.5 h-3.5 text-purple-400 mr-1" />
              <span>HTML Embed Snippet</span>
            </label>
            <div className="flex items-center space-x-2 bg-[#222634] p-1.5 rounded-xl border border-gray-700">
              <input
                type="text"
                readOnly
                value={embedCode}
                className="bg-transparent text-gray-400 text-[11px] px-3 py-1 flex-1 focus:outline-none font-mono truncate"
              />
              <button
                onClick={handleCopyEmbed}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition ${
                  copiedEmbed ? 'bg-emerald-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}
              >
                {copiedEmbed ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmbed ? 'Copied!' : 'Copy Embed'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-800 bg-[#1c202b] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
