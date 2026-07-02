import React from 'react';
import { 
  Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, 
  Copy, Trash2, 
  ArrowUpToLine, ArrowDownToLine, ArrowLeftToLine, ArrowRightToLine, 
  Minimize2, Filter
} from 'lucide-react';
import * as fabric from 'fabric';
import { useEditorStore } from '../../store/useEditorStore';
import { FONT_FAMILIES } from '../../data/presets';
import { alignSelectedObject, arrangeLayer, applyImageFilter } from '../../utils/canvasHelpers';

export const PropertyInspector: React.FC = () => {
  const { selectedObject, canvas, pushHistory, syncLayers, setSelectedObject } = useEditorStore();

  if (!selectedObject || !canvas) {
    return null;
  }

  const isText = selectedObject instanceof fabric.Textbox || selectedObject instanceof fabric.IText || selectedObject instanceof fabric.Text;
  const isImage = selectedObject instanceof fabric.Image;
  const isRect = selectedObject instanceof fabric.Rect;
  const isShape = selectedObject instanceof fabric.Rect || selectedObject instanceof fabric.Circle || selectedObject instanceof fabric.Triangle;

  // Handle property modification with undo snapshot
  const updateProp = (key: string, val: any) => {
    selectedObject.set(key as any, val);
    selectedObject.setCoords();
    canvas.requestRenderAll();
    pushHistory();
  };

  // Duplicate object
  const handleDuplicate = () => {
    selectedObject.clone().then((clonedObj: fabric.Object) => {
      canvas.discardActiveObject();
      clonedObj.set({
        left: (clonedObj.left || 0) + 20,
        top: (clonedObj.top || 0) + 20,
        evented: true
      });
      if (clonedObj instanceof fabric.ActiveSelection) {
        clonedObj.canvas = canvas;
        clonedObj.forEachObject((obj) => {
          canvas.add(obj);
        });
        clonedObj.setCoords();
      } else {
        canvas.add(clonedObj);
      }
      canvas.setActiveObject(clonedObj);
      canvas.requestRenderAll();
      syncLayers();
      pushHistory();
    });
  };

  // Delete object
  const handleDelete = () => {
    canvas.remove(selectedObject);
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    setSelectedObject(null);
    syncLayers();
    pushHistory();
  };

  return (
    <div className="bg-[#1c202b] border-b border-gray-800/80 px-4 py-2 flex items-center justify-between space-x-4 select-none z-20 shadow-sm overflow-x-auto custom-scrollbar shrink-0">
      <div className="flex items-center space-x-3 text-xs shrink-0">
        <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-400 font-bold uppercase tracking-wider text-[10px] border border-indigo-500/30">
          {isText ? 'Text' : isImage ? 'Image' : isShape ? 'Shape' : 'Element'}
        </span>

        <div className="h-4 w-px bg-gray-700" />

        {/* ================= TEXT CONTROLS ================= */}
        {isText && (
          <div className="flex items-center space-x-3">
            {/* Font Family */}
            <select
              value={(selectedObject as any).fontFamily || 'Inter, sans-serif'}
              onChange={(e) => updateProp('fontFamily', e.target.value)}
              className="bg-[#222634] text-white px-2 py-1 rounded-lg border border-gray-700 text-xs focus:outline-none focus:border-indigo-500 max-w-[140px]"
            >
              {FONT_FAMILIES.map((f) => (
                <option key={f.name} value={f.family}>
                  {f.name}
                </option>
              ))}
            </select>

            {/* Font Size */}
            <div className="flex items-center space-x-1 bg-[#222634] px-2 py-0.5 rounded-lg border border-gray-700">
              <span className="text-gray-400 text-[10px]">px</span>
              <input
                type="number"
                value={Math.round((selectedObject as any).fontSize || 48)}
                onChange={(e) => updateProp('fontSize', Number(e.target.value))}
                className="w-12 bg-transparent text-white text-xs text-center focus:outline-none font-mono"
              />
            </div>

            {/* Text Color */}
            <div className="flex items-center space-x-1.5" title="Text Color">
              <input
                type="color"
                value={(selectedObject as any).fill || '#ffffff'}
                onChange={(e) => updateProp('fill', e.target.value)}
                className="w-6 h-6 rounded-md cursor-pointer bg-transparent border-0"
              />
            </div>

            {/* Bold, Italic, Underline */}
            <div className="flex items-center space-x-0.5 bg-[#222634] p-0.5 rounded-lg border border-gray-700">
              <button
                onClick={() => updateProp('fontWeight', (selectedObject as any).fontWeight === 'bold' ? 'normal' : 'bold')}
                className={`p-1 rounded ${(selectedObject as any).fontWeight === 'bold' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
                title="Bold"
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => updateProp('fontStyle', (selectedObject as any).fontStyle === 'italic' ? 'normal' : 'italic')}
                className={`p-1 rounded ${(selectedObject as any).fontStyle === 'italic' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
                title="Italic"
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => updateProp('underline', !(selectedObject as any).underline)}
                className={`p-1 rounded ${(selectedObject as any).underline ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
                title="Underline"
              >
                <Underline className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Text Align */}
            <div className="flex items-center space-x-0.5 bg-[#222634] p-0.5 rounded-lg border border-gray-700">
              {['left', 'center', 'right'].map((align) => (
                <button
                  key={align}
                  onClick={() => updateProp('textAlign', align)}
                  className={`p-1 rounded ${(selectedObject as any).textAlign === align ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
                  title={`Align ${align}`}
                >
                  {align === 'left' && <AlignLeft className="w-3.5 h-3.5" />}
                  {align === 'center' && <AlignCenter className="w-3.5 h-3.5" />}
                  {align === 'right' && <AlignRight className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= SHAPE CONTROLS ================= */}
        {isShape && (
          <div className="flex items-center space-x-3">
            {/* Fill Color */}
            <div className="flex items-center space-x-1.5">
              <span className="text-gray-400 text-xs">Fill:</span>
              <input
                type="color"
                value={(selectedObject as any).fill || '#6366f1'}
                onChange={(e) => updateProp('fill', e.target.value)}
                className="w-6 h-6 rounded-md cursor-pointer bg-transparent border-0"
              />
            </div>

            {/* Stroke Color */}
            <div className="flex items-center space-x-1.5">
              <span className="text-gray-400 text-xs">Border:</span>
              <input
                type="color"
                value={(selectedObject as any).stroke || '#000000'}
                onChange={(e) => updateProp('stroke', e.target.value)}
                className="w-6 h-6 rounded-md cursor-pointer bg-transparent border-0"
              />
            </div>

            {/* Stroke Width */}
            <div className="flex items-center space-x-1">
              <span className="text-gray-400 text-xs">Width:</span>
              <input
                type="range"
                min="0"
                max="20"
                value={(selectedObject as any).strokeWidth || 0}
                onChange={(e) => updateProp('strokeWidth', Number(e.target.value))}
                className="w-16 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            {/* Corner Radius for Rect */}
            {isRect && (
              <div className="flex items-center space-x-1">
                <span className="text-gray-400 text-xs">Radius:</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={(selectedObject as any).rx || 0}
                  onChange={(e) => {
                    updateProp('rx', Number(e.target.value));
                    updateProp('ry', Number(e.target.value));
                  }}
                  className="w-16 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            )}
          </div>
        )}

        {/* ================= IMAGE FILTERS ================= */}
        {isImage && (
          <div className="flex items-center space-x-2">
            <span className="text-gray-400 text-xs flex items-center">
              <Filter className="w-3.5 h-3.5 mr-1 text-purple-400" />
              Filters:
            </span>
            <div className="flex items-center space-x-1">
              {['none', 'grayscale', 'sepia', 'invert', 'vintage'].map((fName) => (
                <button
                  key={fName}
                  onClick={() => {
                    applyImageFilter(selectedObject as fabric.Image, fName);
                    pushHistory();
                  }}
                  className="px-2 py-1 rounded bg-[#222634] hover:bg-purple-600/30 border border-gray-700 text-gray-300 hover:text-white text-[11px] capitalize transition"
                >
                  {fName}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= OPACITY & ALIGNMENT (ALL) ================= */}
        <div className="h-4 w-px bg-gray-700" />

        <div className="flex items-center space-x-2">
          <span className="text-gray-400 text-xs">Opacity:</span>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.05"
            value={selectedObject.opacity !== undefined ? selectedObject.opacity : 1}
            onChange={(e) => updateProp('opacity', Number(e.target.value))}
            className="w-16 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        <div className="h-4 w-px bg-gray-700" />

        {/* Alignment Buttons */}
        <div className="flex items-center space-x-1 bg-[#222634] p-0.5 rounded-lg border border-gray-700">
          <button
            onClick={() => { alignSelectedObject(canvas, 'left'); pushHistory(); }}
            className="p-1 text-gray-400 hover:text-white rounded"
            title="Align Left"
          >
            <ArrowLeftToLine className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => { alignSelectedObject(canvas, 'center-h'); pushHistory(); }}
            className="p-1 text-gray-400 hover:text-white rounded"
            title="Center Horizontally"
          >
            <Minimize2 className="w-3.5 h-3.5 rotate-90" />
          </button>
          <button
            onClick={() => { alignSelectedObject(canvas, 'right'); pushHistory(); }}
            className="p-1 text-gray-400 hover:text-white rounded"
            title="Align Right"
          >
            <ArrowRightToLine className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => { alignSelectedObject(canvas, 'top'); pushHistory(); }}
            className="p-1 text-gray-400 hover:text-white rounded"
            title="Align Top"
          >
            <ArrowUpToLine className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => { alignSelectedObject(canvas, 'center-v'); pushHistory(); }}
            className="p-1 text-gray-400 hover:text-white rounded"
            title="Center Vertically"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => { alignSelectedObject(canvas, 'bottom'); pushHistory(); }}
            className="p-1 text-gray-400 hover:text-white rounded"
            title="Align Bottom"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="h-4 w-px bg-gray-700" />

        {/* Layer Arrangement */}
        <div className="flex items-center space-x-1 bg-[#222634] p-0.5 rounded-lg border border-gray-700">
          <button
            onClick={() => { arrangeLayer(canvas, 'front'); syncLayers(); pushHistory(); }}
            className="px-2 py-0.5 text-gray-300 hover:text-white text-[11px] rounded font-medium"
            title="Bring to Front"
          >
            Front
          </button>
          <button
            onClick={() => { arrangeLayer(canvas, 'back'); syncLayers(); pushHistory(); }}
            className="px-2 py-0.5 text-gray-300 hover:text-white text-[11px] rounded font-medium"
            title="Send to Back"
          >
            Back
          </button>
        </div>
      </div>

      {/* Right actions: Duplicate & Delete */}
      <div className="flex items-center space-x-2 shrink-0 ml-4">
        <button
          onClick={handleDuplicate}
          className="flex items-center space-x-1 px-2.5 py-1 bg-[#222634] hover:bg-indigo-600/30 text-gray-200 hover:text-white border border-gray-700 hover:border-indigo-500 rounded-lg text-xs transition"
          title="Duplicate Element (Ctrl+D)"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>Duplicate</span>
        </button>

        <button
          onClick={handleDelete}
          className="flex items-center space-x-1 px-2.5 py-1 bg-rose-500/10 hover:bg-rose-600/30 text-rose-300 hover:text-white border border-rose-500/30 hover:border-rose-500 rounded-lg text-xs transition"
          title="Delete Element (Del)"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};
