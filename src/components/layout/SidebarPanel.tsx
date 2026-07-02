import React, { useState, useRef } from 'react';
import { 
  Search, Plus, Upload, Trash2, Eye, EyeOff, Lock, Unlock, 
  ArrowUp, ArrowDown, Sparkles, FileUp, FileDown, 
  RefreshCw, Folder
} from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';
import { TEMPLATES } from '../../data/templates';
import { STICKERS } from '../../data/stickers';
import { STOCK_IMAGES } from '../../data/stockMedia';
import { COLOR_PALETTES, FONT_FAMILIES } from '../../data/presets';
import { 
  addTextElement, addShapeElement, addImageElement, 
  addSvgSticker 
} from '../../utils/canvasHelpers';
import { exportProjectToFile, importProjectFromFile, deleteProject, createNewProject } from '../../services/storage';
import { TemplateItem } from '../../types/editor';

export const SidebarPanel: React.FC = () => {
  const { 
    activeTool, 
    canvas, 
    pushHistory, 
    syncLayers, 
    layers, 
    activeProject, 
    setActiveProject,
    allProjects,
    loadAllProjects,
    updateProjectMetadata
  } = useEditorStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [aiPrompt, setAiPrompt] = useState('Neon Cyberpunk Synthwave Poster with glowing text');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [bgHex, setBgHex] = useState(activeProject?.backgroundColor || '#18181b');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importFileRef = useRef<HTMLInputElement>(null);

  // Load a template onto canvas
  const handleLoadTemplate = async (tpl: TemplateItem) => {
    if (!canvas) return;
    
    // Save undo state before clearing
    pushHistory();
    
    canvas.clear();
    canvas.backgroundColor = tpl.backgroundColor;
    
    // Update project metadata to match template
    if (activeProject) {
      updateProjectMetadata({
        title: tpl.title,
        width: tpl.width,
        height: tpl.height,
        backgroundColor: tpl.backgroundColor
      });
    }

    for (const el of tpl.elements) {
      if (el.type === 'text') {
        addTextElement(canvas, el.options.text || 'Text', el.options);
      } else if (el.type === 'rect' || el.type === 'circle' || el.type === 'triangle' || el.type === 'line') {
        addShapeElement(canvas, el.type as any, el.options);
      }
    }
    
    canvas.requestRenderAll();
    syncLayers();
    pushHistory();
  };

  // Upload custom local image
  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !canvas) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const url = evt.target?.result as string;
      if (url) {
        addImageElement(canvas, url).then(() => {
          pushHistory();
          syncLayers();
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Import JSON project
  const handleImportProject = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imported = await importProjectFromFile(file);
      await loadAllProjects();
      setActiveProject(imported);
      if (canvas && imported.canvasJson) {
        canvas.clear();
        canvas.backgroundColor = imported.backgroundColor;
        await canvas.loadFromJSON(JSON.parse(imported.canvasJson));
        canvas.requestRenderAll();
        syncLayers();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to import project file');
    }
    e.target.value = '';
  };

  // AI Generator Simulator
  const handleGenerateAI = () => {
    if (!canvas || !aiPrompt.trim() || isGeneratingAi) return;
    setIsGeneratingAi(true);
    
    setTimeout(() => {
      pushHistory();
      
      const promptLower = aiPrompt.toLowerCase();
      let bgColor = '#0f172a';
      let titleText = 'AI GENERATED ART';
      let subText = aiPrompt.toUpperCase();
      let accentColor = '#6366f1';
      
      if (promptLower.includes('neon') || promptLower.includes('cyber') || promptLower.includes('synth')) {
        bgColor = '#050510';
        titleText = 'CYBERPUNK 2026';
        accentColor = '#00ffff';
      } else if (promptLower.includes('coffee') || promptLower.includes('retail') || promptLower.includes('sale')) {
        bgColor = '#271c19';
        titleText = 'ARTISAN COFFEE';
        accentColor = '#ffb74d';
      } else if (promptLower.includes('tech') || promptLower.includes('conference') || promptLower.includes('summit')) {
        bgColor = '#0f172a';
        titleText = 'FUTURE TECH SUMMIT';
        accentColor = '#38bdf8';
      } else if (promptLower.includes('gold') || promptLower.includes('minimal') || promptLower.includes('luxury')) {
        bgColor = '#1c1c1c';
        titleText = 'LUXURY EDITION';
        accentColor = '#fbbf24';
      }
      
      canvas.backgroundColor = bgColor;
      if (activeProject) {
        updateProjectMetadata({ backgroundColor: bgColor });
      }

      // Add decorative shape
      addShapeElement(canvas, 'circle', {
        left: canvas.width ? canvas.width * 0.5 - 150 : 300,
        top: canvas.height ? canvas.height * 0.3 - 150 : 200,
        radius: 150,
        fill: accentColor,
        opacity: 0.25
      });

      // Add Title
      addTextElement(canvas, titleText, {
        left: 100,
        top: 250,
        fontSize: 72,
        fill: '#ffffff',
        fontFamily: 'Impact, sans-serif'
      });

      // Add Subtitle
      addTextElement(canvas, subText, {
        left: 100,
        top: 360,
        fontSize: 28,
        fill: accentColor,
        fontFamily: 'Inter, sans-serif',
        width: 800
      });

      setIsGeneratingAi(false);
      pushHistory();
      syncLayers();
    }, 1200);
  };

  return (
    <aside className="w-80 bg-[#181b24] border-r border-gray-800/80 flex flex-col h-full select-none overflow-hidden z-10 shrink-0">
      {/* Panel Header */}
      <div className="p-4 border-b border-gray-800/80 flex items-center justify-between bg-[#1c202b]">
        <h2 className="font-bold text-sm tracking-wide text-white uppercase flex items-center space-x-2">
          <span>{activeTool === 'ai' ? 'AI Design Studio' : activeTool.charAt(0).toUpperCase() + activeTool.slice(1)}</span>
        </h2>
        {activeTool === 'templates' && (
          <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20 font-medium">
            {TEMPLATES.length} Presets
          </span>
        )}
      </div>

      {/* Search Input for relevant tabs */}
      {['templates', 'image', 'icons'].includes(activeTool) && (
        <div className="p-3 border-b border-gray-800/60 bg-[#181b24]">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder={`Search ${activeTool}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#222634] text-white pl-9 pr-3 py-1.5 rounded-xl text-xs border border-gray-700 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
        </div>
      )}

      {/* Panel Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar">
        {/* ================= 1. TEMPLATES TAB ================= */}
        {activeTool === 'templates' && (
          <div className="space-y-4">
            {/* Category filter pills */}
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Events & Conferences', 'Food & Retail', 'Music & Art', 'Social Media', 'Quotes'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-[#222634] text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat === 'Events & Conferences' ? 'Events' : cat === 'Food & Retail' ? 'Retail' : cat}
                </button>
              ))}
            </div>

            {/* Template Cards */}
            <div className="grid grid-cols-1 gap-3">
              {TEMPLATES.filter(t => selectedCategory === 'All' || t.category === selectedCategory)
                .filter(t => !searchQuery || t.title.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((tpl) => (
                  <div
                    key={tpl.id}
                    onClick={() => handleLoadTemplate(tpl)}
                    className="group relative bg-[#222634] rounded-xl border border-gray-700/80 overflow-hidden cursor-pointer hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/10 transition transform hover:-translate-y-0.5"
                  >
                    <div className="h-36 w-full relative overflow-hidden bg-gray-900">
                      <img 
                        src={tpl.thumbnail} 
                        alt={tpl.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white">
                        <span className="font-bold text-xs truncate drop-shadow">{tpl.title}</span>
                        <span className="text-[10px] bg-indigo-600/80 backdrop-blur px-1.5 py-0.5 rounded text-white font-mono shrink-0">
                          {tpl.width}×{tpl.height}
                        </span>
                      </div>
                    </div>
                    <div className="p-2 bg-[#1e222f] flex items-center justify-between text-[11px] text-gray-400">
                      <span>{tpl.category}</span>
                      <span className="text-indigo-400 font-medium group-hover:underline">Click to apply →</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ================= 2. TEXT TAB ================= */}
        {activeTool === 'text' && (
          <div className="space-y-4">
            <button
              onClick={() => {
                if (canvas) {
                  addTextElement(canvas, 'Add Headline Text', { fontSize: 64, fontWeight: 'bold' });
                  pushHistory();
                  syncLayers();
                }
              }}
              className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center space-x-2 transition transform active:scale-95 text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Heading</span>
            </button>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                onClick={() => {
                  if (canvas) {
                    addTextElement(canvas, 'Subheading text', { fontSize: 36, fontWeight: 'medium', fill: '#e2e8f0' });
                    pushHistory();
                    syncLayers();
                  }
                }}
                className="w-full py-2.5 px-3 bg-[#222634] hover:bg-[#2c3144] text-gray-200 hover:text-white rounded-xl border border-gray-700/80 text-left font-semibold text-sm transition"
              >
                Add Subheading
              </button>

              <button
                onClick={() => {
                  if (canvas) {
                    addTextElement(canvas, 'Add a little bit of body text. Click to edit and customize typography.', { 
                      fontSize: 24, 
                      fontWeight: 'normal', 
                      fill: '#cbd5e1',
                      width: 350
                    });
                    pushHistory();
                    syncLayers();
                  }
                }}
                className="w-full py-2.5 px-3 bg-[#222634] hover:bg-[#2c3144] text-gray-400 hover:text-gray-200 rounded-xl border border-gray-700/80 text-left font-normal text-xs transition"
              >
                Add body text paragraph
              </button>
            </div>

            <div className="pt-2 border-t border-gray-800">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2.5">Text Styles & Badges</h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    if (canvas) {
                      addTextElement(canvas, 'SALE 50% OFF', {
                        fontSize: 48,
                        fontFamily: 'Impact, sans-serif',
                        fill: '#facc15',
                        stroke: '#ef4444',
                        strokeWidth: 4,
                        shadow: { color: 'rgba(0,0,0,0.8)', blur: 10, offsetX: 4, offsetY: 4 }
                      });
                      pushHistory();
                      syncLayers();
                    }
                  }}
                  className="p-3 bg-gradient-to-br from-red-600 to-amber-600 rounded-xl text-center font-black text-xs text-yellow-300 tracking-wider shadow hover:scale-105 transition"
                >
                  SALE 50%
                </button>

                <button
                  onClick={() => {
                    if (canvas) {
                      addTextElement(canvas, 'NEON GLOW', {
                        fontSize: 48,
                        fontFamily: 'Courier New, monospace',
                        fill: '#00ffff',
                        shadow: { color: '#ff00ff', blur: 25, offsetX: 0, offsetY: 0 }
                      });
                      pushHistory();
                      syncLayers();
                    }
                  }}
                  className="p-3 bg-[#0d0f17] border border-cyan-500/50 rounded-xl text-center font-bold text-xs text-cyan-400 shadow hover:scale-105 transition"
                >
                  NEON GLOW
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-800">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Available Font Families</h3>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {FONT_FAMILIES.map((f) => (
                  <div key={f.name} className="p-2 bg-[#222634] rounded-lg text-xs text-gray-300 flex items-center justify-between">
                    <span style={{ fontFamily: f.family }}>{f.name}</span>
                    <span className="text-[10px] text-gray-500">Preset</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= 3. SHAPES TAB ================= */}
        {activeTool === 'shape' && (
          <div className="space-y-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Geometric Shapes</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { type: 'rect', label: 'Rectangle', icon: '■', opts: { width: 300, height: 200, fill: '#6366f1' } },
                { type: 'rect', label: 'Rounded Box', icon: '▢', opts: { width: 300, height: 200, fill: '#8b5cf6', rx: 30, ry: 30 } },
                { type: 'circle', label: 'Circle', icon: '●', opts: { radius: 120, fill: '#ec4899' } },
                { type: 'triangle', label: 'Triangle', icon: '▲', opts: { width: 220, height: 220, fill: '#10b981' } },
                { type: 'line', label: 'Solid Line', icon: '—', opts: { length: 400, stroke: '#38bdf8', strokeWidth: 10 } },
                { type: 'rect', label: 'Outline Frame', icon: '☐', opts: { width: 350, height: 350, fill: 'transparent', stroke: '#fbbf24', strokeWidth: 8 } },
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    if (canvas) {
                      addShapeElement(canvas, item.type as any, item.opts);
                      pushHistory();
                      syncLayers();
                    }
                  }}
                  className="p-3 bg-[#222634] hover:bg-[#2c3144] border border-gray-700/80 hover:border-indigo-500 rounded-xl flex flex-col items-center justify-center space-y-1.5 transition transform hover:scale-105"
                >
                  <span className="text-2xl text-indigo-400">{item.icon}</span>
                  <span className="text-xs font-medium text-gray-200">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= 4. PHOTOS / MEDIA TAB ================= */}
        {activeTool === 'image' && (
          <div className="space-y-4">
            {/* Upload custom image */}
            <div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleUploadImage}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg flex items-center justify-center space-x-2 transition text-xs"
              >
                <Upload className="w-4 h-4" />
                <span>Upload Image from Computer</span>
              </button>
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Abstract', 'Technology', 'Nature', 'Business', 'Texture', 'People'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-purple-600 text-white'
                      : 'bg-[#222634] text-gray-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Stock Images Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {STOCK_IMAGES.filter(img => selectedCategory === 'All' || img.category === selectedCategory)
                .filter(img => !searchQuery || img.title.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((img) => (
                  <div
                    key={img.id}
                    onClick={() => {
                      if (canvas) {
                        addImageElement(canvas, img.url).then(() => {
                          pushHistory();
                          syncLayers();
                        });
                      }
                    }}
                    className="group relative h-28 bg-gray-900 rounded-xl overflow-hidden cursor-pointer border border-gray-700/80 hover:border-purple-500 transition shadow"
                  >
                    <img src={img.thumb} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-2">
                      <span className="text-[10px] font-semibold text-white truncate">{img.title}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ================= 5. STICKERS & ICONS TAB ================= */}
        {activeTool === 'icons' && (
          <div className="space-y-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Vector Stickers & Badges</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {STICKERS.filter(st => !searchQuery || st.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((st) => (
                  <div
                    key={st.id}
                    onClick={() => {
                      if (canvas && st.svg) {
                        addSvgSticker(canvas, st.svg).then(() => {
                          pushHistory();
                          syncLayers();
                        });
                      }
                    }}
                    className="p-3 bg-[#222634] hover:bg-[#2c3144] border border-gray-700/80 hover:border-indigo-500 rounded-xl flex flex-col items-center justify-center space-y-2 cursor-pointer transition transform hover:scale-105"
                  >
                    {st.svg && (
                      <div className="w-12 h-12 flex items-center justify-center" dangerouslySetInnerHTML={{ __html: st.svg }} />
                    )}
                    <span className="text-[11px] font-medium text-gray-300 text-center truncate w-full">{st.name}</span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ================= 6. BACKGROUND TAB ================= */}
        {activeTool === 'background' && (
          <div className="space-y-5">
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                Custom Background Color
              </label>
              <div className="flex items-center space-x-3 bg-[#222634] p-2 rounded-xl border border-gray-700">
                <input
                  type="color"
                  value={bgHex}
                  onChange={(e) => {
                    const val = e.target.value;
                    setBgHex(val);
                    if (canvas && activeProject) {
                      canvas.backgroundColor = val;
                      canvas.requestRenderAll();
                      updateProjectMetadata({ backgroundColor: val });
                    }
                  }}
                  className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                />
                <input
                  type="text"
                  value={bgHex}
                  onChange={(e) => {
                    const val = e.target.value;
                    setBgHex(val);
                    if (canvas && val.startsWith('#') && (val.length === 4 || val.length === 7)) {
                      canvas.backgroundColor = val;
                      canvas.requestRenderAll();
                      updateProjectMetadata({ backgroundColor: val });
                    }
                  }}
                  className="bg-[#181b24] text-white px-3 py-1.5 rounded-lg text-xs font-mono w-28 border border-gray-700"
                />
              </div>
            </div>

            {/* Color Palettes */}
            <div className="space-y-4">
              {COLOR_PALETTES.map((pal) => (
                <div key={pal.name} className="space-y-1.5">
                  <span className="text-xs font-medium text-gray-300">{pal.name}</span>
                  <div className="grid grid-cols-9 gap-1.5">
                    {pal.colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setBgHex(c);
                          if (canvas && activeProject) {
                            canvas.backgroundColor = c;
                            canvas.requestRenderAll();
                            updateProjectMetadata({ backgroundColor: c });
                            pushHistory();
                          }
                        }}
                        style={{ backgroundColor: c }}
                        className="w-7 h-7 rounded-lg border border-white/10 hover:scale-110 transition shadow-sm"
                        title={c}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Transparent background option */}
            <div className="pt-4 border-t border-gray-800">
              <button
                onClick={() => {
                  if (canvas && activeProject) {
                    canvas.backgroundColor = 'transparent';
                    canvas.requestRenderAll();
                    updateProjectMetadata({ backgroundColor: 'transparent' });
                    pushHistory();
                  }
                }}
                className="w-full py-2.5 px-3 bg-checkered rounded-xl border border-gray-700 text-gray-900 font-bold text-xs hover:opacity-90 transition text-center shadow"
              >
                Set Transparent Background
              </button>
            </div>
          </div>
        )}

        {/* ================= 7. LAYERS TAB ================= */}
        {activeTool === 'layers' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span>Canvas Layers ({layers.length})</span>
              <span>Reorder / Lock / Hide</span>
            </div>

            {layers.length === 0 ? (
              <div className="text-center py-10 text-gray-500 text-xs">
                No elements on canvas. Add text, shapes, or images from the left dock!
              </div>
            ) : (
              <div className="space-y-2">
                {layers.map((layer, idx) => {
                  // Find corresponding canvas object
                  const obj = canvas?.getObjects().reverse()[idx];
                  const isSelected = canvas?.getActiveObject() === obj;

                  return (
                    <div
                      key={layer.id}
                      onClick={() => {
                        if (canvas && obj) {
                          canvas.setActiveObject(obj);
                          canvas.requestRenderAll();
                        }
                      }}
                      className={`p-2.5 rounded-xl border flex items-center justify-between transition cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600/20 border-indigo-500 text-white'
                          : 'bg-[#222634] border-gray-700/80 text-gray-300 hover:bg-[#2c3144]'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 truncate flex-1 mr-2">
                        <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 shrink-0">
                          {layer.type}
                        </span>
                        <span className="text-xs truncate font-medium">{layer.name}</span>
                      </div>

                      <div className="flex items-center space-x-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        {/* Visibility */}
                        <button
                          onClick={() => {
                            if (obj && canvas) {
                              obj.visible = !obj.visible;
                              canvas.discardActiveObject();
                              canvas.requestRenderAll();
                              syncLayers();
                              pushHistory();
                            }
                          }}
                          className="p-1 text-gray-400 hover:text-white rounded"
                          title={layer.visible ? 'Hide Layer' : 'Show Layer'}
                        >
                          {layer.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 text-rose-400" />}
                        </button>

                        {/* Lock / Unlock */}
                        <button
                          onClick={() => {
                            if (obj && canvas) {
                              const nextLocked = !layer.locked;
                              obj.selectable = !nextLocked;
                              obj.evented = !nextLocked;
                              canvas.discardActiveObject();
                              canvas.requestRenderAll();
                              syncLayers();
                              pushHistory();
                            }
                          }}
                          className="p-1 text-gray-400 hover:text-white rounded"
                          title={layer.locked ? 'Unlock Layer' : 'Lock Layer'}
                        >
                          {layer.locked ? <Lock className="w-3.5 h-3.5 text-amber-400" /> : <Unlock className="w-3.5 h-3.5" />}
                        </button>

                        {/* Reorder Up/Down */}
                        <button
                          onClick={() => {
                            if (obj && canvas) {
                              canvas.bringObjectForward(obj);
                              canvas.requestRenderAll();
                              syncLayers();
                              pushHistory();
                            }
                          }}
                          disabled={idx === 0}
                          className={`p-1 rounded ${idx === 0 ? 'text-gray-600' : 'text-gray-400 hover:text-white'}`}
                          title="Bring Forward"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (obj && canvas) {
                              canvas.sendObjectBackwards(obj);
                              canvas.requestRenderAll();
                              syncLayers();
                              pushHistory();
                            }
                          }}
                          disabled={idx === layers.length - 1}
                          className={`p-1 rounded ${idx === layers.length - 1 ? 'text-gray-600' : 'text-gray-400 hover:text-white'}`}
                          title="Send Backward"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete Layer */}
                        <button
                          onClick={() => {
                            if (obj && canvas) {
                              canvas.remove(obj);
                              canvas.discardActiveObject();
                              canvas.requestRenderAll();
                              syncLayers();
                              pushHistory();
                            }
                          }}
                          className="p-1 text-gray-400 hover:text-rose-400 rounded"
                          title="Delete Layer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================= 8. AI STUDIO TAB ================= */}
        {activeTool === 'ai' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 p-3.5 rounded-2xl border border-purple-500/30">
              <div className="flex items-center space-x-2 text-purple-300 font-bold text-xs mb-1">
                <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span>AI Layout Synthesizer</span>
              </div>
              <p className="text-[11px] text-gray-300 leading-relaxed">
                Describe the design, aesthetic, or poster you want to build. Our AI engine will generate elements, typography, and color schemes directly onto your canvas!
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-300">Prompt Description</label>
              <textarea
                rows={3}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g. Neon Synthwave Cyberpunk Poster with glowing cyberpunk headline..."
                className="w-full bg-[#222634] text-white p-3 rounded-xl text-xs border border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>

            <button
              onClick={handleGenerateAI}
              disabled={isGeneratingAi || !aiPrompt.trim()}
              className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:opacity-90 disabled:opacity-50 text-white font-bold rounded-xl shadow-lg shadow-purple-600/30 flex items-center justify-center space-x-2 transition text-xs"
            >
              {isGeneratingAi ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Canvas Art...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Design with AI</span>
                </>
              )}
            </button>

            <div className="pt-2">
              <label className="text-[11px] font-semibold text-gray-400 block mb-2">Try AI Presets:</label>
              <div className="space-y-2">
                {[
                  'Neon Synthwave Cyberpunk Poster',
                  'Artisan Coffee Roasters Promo Sale',
                  'Future Tech AI Summit Banner 2026',
                  'Luxury Gold Edition Minimalist Quote'
                ].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setAiPrompt(preset)}
                    className="w-full text-left p-2 bg-[#222634] hover:bg-purple-500/20 text-gray-300 hover:text-white rounded-lg text-xs border border-gray-700/80 transition flex items-center justify-between"
                  >
                    <span className="truncate">{preset}</span>
                    <span className="text-[10px] text-purple-400 font-semibold shrink-0 ml-2">Try →</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= 9. LOCAL PROJECTS TAB ================= */}
        {activeTool === 'projects' && (
          <div className="space-y-4">
            <div className="bg-[#222634] p-3 rounded-xl border border-gray-700/80 flex items-center justify-between">
              <div className="text-xs">
                <span className="font-bold text-gray-200 block">Local-First Storage</span>
                <span className="text-gray-400 text-[10px]">IndexedDB offline persistent storage</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                {allProjects.length} Saved
              </span>
            </div>

            {/* Import / Export JSON buttons */}
            <div className="grid grid-cols-2 gap-2">
              <input
                type="file"
                ref={importFileRef}
                onChange={handleImportProject}
                accept=".vnac,.json"
                className="hidden"
              />
              <button
                onClick={() => importFileRef.current?.click()}
                className="py-2.5 px-3 bg-[#222634] hover:bg-[#2c3144] border border-gray-700 rounded-xl text-xs font-medium text-gray-200 flex items-center justify-center space-x-1.5 transition"
              >
                <FileUp className="w-3.5 h-3.5 text-indigo-400" />
                <span>Import (.vnac)</span>
              </button>

              <button
                onClick={() => {
                  if (activeProject && canvas) {
                    const jsonStr = JSON.stringify((canvas as any).toJSON(['id', 'layerName', 'selectable', 'evented']));
                    exportProjectToFile({ ...activeProject, canvasJson: jsonStr });
                  }
                }}
                className="py-2.5 px-3 bg-[#222634] hover:bg-[#2c3144] border border-gray-700 rounded-xl text-xs font-medium text-gray-200 flex items-center justify-center space-x-1.5 transition"
              >
                <FileDown className="w-3.5 h-3.5 text-emerald-400" />
                <span>Export (.vnac)</span>
              </button>
            </div>

            {/* Projects List */}
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">My Saved Designs</h3>
              
              {allProjects.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-xs">
                  No saved projects yet. Any edit you make is automatically saved to IndexedDB!
                </div>
              ) : (
                allProjects.map((proj) => {
                  const isCurrent = activeProject?.id === proj.id;
                  return (
                    <div
                      key={proj.id}
                      onClick={async () => {
                        if (isCurrent) return;
                        setActiveProject(proj);
                        if (canvas && proj.canvasJson) {
                          canvas.clear();
                          canvas.backgroundColor = proj.backgroundColor;
                          await canvas.loadFromJSON(JSON.parse(proj.canvasJson));
                          canvas.requestRenderAll();
                          syncLayers();
                        }
                      }}
                      className={`p-3 rounded-xl border flex items-center justify-between transition cursor-pointer ${
                        isCurrent 
                          ? 'bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-indigo-500' 
                          : 'bg-[#222634] border-gray-700/80 hover:border-gray-500'
                      }`}
                    >
                      <div className="truncate flex-1 mr-2">
                        <div className="flex items-center space-x-1.5">
                          <Folder className={`w-3.5 h-3.5 ${isCurrent ? 'text-indigo-400' : 'text-gray-400'}`} />
                          <span className="font-bold text-xs text-white truncate">{proj.title || 'Untitled Design'}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-[10px] text-gray-400 mt-1 font-mono">
                          <span>{proj.width}×{proj.height}px</span>
                          <span>•</span>
                          <span>{new Date(proj.updatedAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1" onClick={(e) => e.stopPropagation()}>
                        {isCurrent && (
                          <span className="px-1.5 py-0.5 rounded bg-indigo-500 text-[10px] font-bold text-white mr-1">
                            Active
                          </span>
                        )}

                        <button
                          onClick={async () => {
                            if (confirm(`Delete project "${proj.title}"?`)) {
                              await deleteProject(proj.id);
                              await loadAllProjects();
                              if (isCurrent && allProjects.length > 1) {
                                const next = allProjects.find(p => p.id !== proj.id);
                                if (next) setActiveProject(next);
                              } else if (allProjects.length <= 1) {
                                createNewProject();
                              }
                            }
                          }}
                          className="p-1.5 text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
