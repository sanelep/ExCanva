import React, { useEffect, useRef, useState } from 'react';
import * as fabric from 'fabric';
import { useEditorStore } from '../../store/useEditorStore';
import { addImageElement } from '../../utils/canvasHelpers';

export const CanvasWorkspace: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);

  const { 
    setCanvas, 
    activeProject, 
    setSelectedObject, 
    syncLayers, 
    pushHistory, 
    zoom, 
    gridEnabled,
    snapEnabled,
    undo,
    redo
  } = useEditorStore();

  const [guidelines, setGuidelines] = useState<{ x: number | null; y: number | null }>({ x: null, y: null });
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  // Initialize Fabric Canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const initWidth = activeProject?.width || 1080;
    const initHeight = activeProject?.height || 1080;
    const initBg = activeProject?.backgroundColor || '#18181b';

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: initWidth,
      height: initHeight,
      backgroundColor: initBg,
      selectionColor: 'rgba(99, 102, 241, 0.15)',
      selectionBorderColor: '#6366f1',
      selectionLineWidth: 1.5,
      preserveObjectStacking: true
    });

    fabricCanvasRef.current = canvas;
    setCanvas(canvas);

    // Event Listeners for Selection
    canvas.on('selection:created', (e) => {
      const selected = e.selected?.[0] || null;
      setSelectedObject(selected);
    });

    canvas.on('selection:updated', (e) => {
      const selected = e.selected?.[0] || null;
      setSelectedObject(selected);
    });

    canvas.on('selection:cleared', () => {
      setSelectedObject(null);
    });

    // Event Listeners for Modifications & History
    canvas.on('object:added', () => {
      syncLayers();
    });

    canvas.on('object:removed', () => {
      syncLayers();
      setSelectedObject(null);
    });

    canvas.on('object:modified', () => {
      syncLayers();
      pushHistory();
    });

    // Snap to Center Guidelines during dragging
    canvas.on('object:moving', (e) => {
      if (!snapEnabled) {
        setGuidelines({ x: null, y: null });
        return;
      }

      const obj = e.target;
      if (!obj || !canvas.width || !canvas.height) return;

      const objCenter = obj.getCenterPoint();
      const canvasCenterX = canvas.width / 2;
      const canvasCenterY = canvas.height / 2;
      const snapThreshold = 10;

      let guideX: number | null = null;
      let guideY: number | null = null;

      // Snap X
      if (Math.abs(objCenter.x - canvasCenterX) < snapThreshold) {
        obj.set({ left: canvasCenterX - (obj.width || 0) * (obj.scaleX || 1) / 2 });
        guideX = canvasCenterX;
      }

      // Snap Y
      if (Math.abs(objCenter.y - canvasCenterY) < snapThreshold) {
        obj.set({ top: canvasCenterY - (obj.height || 0) * (obj.scaleY || 1) / 2 });
        guideY = canvasCenterY;
      }

      setGuidelines({ x: guideX, y: guideY });
    });

    canvas.on('mouse:up', () => {
      setGuidelines({ x: null, y: null });
    });

    // Initial Load of JSON if present
    if (activeProject && activeProject.canvasJson) {
      try {
        const parsed = JSON.parse(activeProject.canvasJson);
        canvas.loadFromJSON(parsed).then(() => {
          canvas.requestRenderAll();
          syncLayers();
        });
      } catch (err) {
        console.error('Error parsing canvas JSON:', err);
      }
    }

    return () => {
      canvas.dispose();
      fabricCanvasRef.current = null;
      setCanvas(null);
    };
  }, []);

  // Update canvas dimensions when activeProject changes
  useEffect(() => {
    const canvas = fabricCanvasRef.current;
    if (!canvas || !activeProject) return;

    if (canvas.width !== activeProject.width || canvas.height !== activeProject.height) {
      canvas.setDimensions({
        width: activeProject.width,
        height: activeProject.height
      });
      canvas.requestRenderAll();
    }
  }, [activeProject?.width, activeProject?.height]);

  // Keyboard Shortcuts Handler (Ctrl+Z, Ctrl+Y, Delete, Arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in an input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      const canvas = fabricCanvasRef.current;
      if (!canvas) return;

      const activeObj = canvas.getActiveObject();

      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
        e.preventDefault();
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        redo();
        e.preventDefault();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (activeObj && !((activeObj as any).isEditing)) {
          canvas.remove(activeObj);
          canvas.discardActiveObject();
          canvas.requestRenderAll();
          setSelectedObject(null);
          syncLayers();
          pushHistory();
          e.preventDefault();
        }
      } else if (activeObj && !((activeObj as any).isEditing)) {
        // Arrow key nudging
        const step = e.shiftKey ? 10 : 1;
        if (e.key === 'ArrowLeft') {
          activeObj.set('left', (activeObj.left || 0) - step);
          activeObj.setCoords();
          canvas.requestRenderAll();
          e.preventDefault();
        } else if (e.key === 'ArrowRight') {
          activeObj.set('left', (activeObj.left || 0) + step);
          activeObj.setCoords();
          canvas.requestRenderAll();
          e.preventDefault();
        } else if (e.key === 'ArrowUp') {
          activeObj.set('top', (activeObj.top || 0) - step);
          activeObj.setCoords();
          canvas.requestRenderAll();
          e.preventDefault();
        } else if (e.key === 'ArrowDown') {
          activeObj.set('top', (activeObj.top || 0) + step);
          activeObj.setCoords();
          canvas.requestRenderAll();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, setSelectedObject, syncLayers, pushHistory]);

  // Drag and Drop files onto Canvas
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);

    const files = e.dataTransfer.files;
    if (files.length > 0 && fabricCanvasRef.current) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (evt) => {
          const url = evt.target?.result as string;
          if (url && fabricCanvasRef.current) {
            addImageElement(fabricCanvasRef.current, url).then(() => {
              pushHistory();
              syncLayers();
            });
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const width = activeProject?.width || 1080;
  const height = activeProject?.height || 1080;

  // Calculate scaled dimensions for display
  const scaledWidth = width * zoom;
  const scaledHeight = height * zoom;

  return (
    <div
      ref={containerRef}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="flex-1 bg-[#0f1117] relative overflow-auto flex items-center justify-center p-12 select-none custom-scrollbar"
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 80%),
          linear-gradient(to right, #181b24 1px, transparent 1px),
          linear-gradient(to bottom, #181b24 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 40px 40px, 40px 40px'
      }}
    >
      {/* Drag & Drop Overlay */}
      {isDraggingOver && (
        <div className="absolute inset-0 bg-indigo-600/20 backdrop-blur-sm z-50 flex flex-col items-center justify-center border-4 border-dashed border-indigo-500 m-6 rounded-3xl animate-pulse">
          <div className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold text-lg shadow-2xl flex items-center space-x-2">
            <span>Drop Image File Here to Add to Canvas</span>
          </div>
        </div>
      )}

      {/* Canvas Viewport Box */}
      <div 
        className="relative shadow-2xl transition-all duration-150 bg-checkered rounded-sm overflow-hidden"
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
          boxShadow: '0 25px 80px -15px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1)'
        }}
      >
        {/* Scaling wrapper for Fabric Canvas */}
        <div 
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top left',
            width: `${width}px`,
            height: `${height}px`
          }}
        >
          <canvas ref={canvasRef} />
        </div>

        {/* Grid Guidelines Overlay */}
        {gridEnabled && (
          <div 
            className="absolute inset-0 pointer-events-none z-10 opacity-30"
            style={{
              backgroundImage: 'linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />
        )}

        {/* Snap Center Guidelines */}
        {guidelines.x !== null && (
          <div 
            className="absolute top-0 bottom-0 pointer-events-none z-20 bg-pink-500 shadow-sm"
            style={{ left: `${guidelines.x * zoom}px`, width: '1.5px' }}
          />
        )}
        {guidelines.y !== null && (
          <div 
            className="absolute left-0 right-0 pointer-events-none z-20 bg-pink-500 shadow-sm"
            style={{ top: `${guidelines.y * zoom}px`, height: '1.5px' }}
          />
        )}
      </div>
    </div>
  );
};
