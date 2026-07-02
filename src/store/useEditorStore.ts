import { create } from 'zustand';
import * as fabric from 'fabric';
import { ActiveTool, DesignProject, LayerItem, HistoryState } from '../types/editor';
import { getAllProjects, saveProject, createNewProject } from '../services/storage';

interface EditorState {
  // Canvas & Tool
  canvas: fabric.Canvas | null;
  activeTool: ActiveTool;
  
  // Project & Local Storage
  activeProject: DesignProject | null;
  allProjects: DesignProject[];
  saveStatus: 'saved' | 'saving' | 'unsaved';
  
  // Selection & Layers
  selectedObject: fabric.Object | null;
  layers: LayerItem[];
  
  // Viewport Controls
  zoom: number;
  gridEnabled: boolean;
  snapEnabled: boolean;
  
  // Undo / Redo History
  history: HistoryState;
  
  // Actions
  setCanvas: (canvas: fabric.Canvas | null) => void;
  setActiveTool: (tool: ActiveTool) => void;
  setActiveProject: (project: DesignProject) => void;
  updateProjectMetadata: (updates: Partial<DesignProject>) => Promise<void>;
  loadAllProjects: () => Promise<void>;
  createNewDesign: (title?: string, width?: number, height?: number, bg?: string, json?: string) => Promise<DesignProject>;
  
  setSelectedObject: (obj: fabric.Object | null) => void;
  syncLayers: () => void;
  
  setZoom: (zoom: number) => void;
  toggleGrid: () => void;
  toggleSnap: () => void;
  
  // History Actions
  pushHistory: (jsonState?: string) => void;
  undo: () => void;
  redo: () => void;
  resetHistory: (initialState?: string) => void;
  
  // Persistence
  triggerSave: () => Promise<void>;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  canvas: null,
  activeTool: 'templates',
  
  activeProject: null,
  allProjects: [],
  saveStatus: 'saved',
  
  selectedObject: null,
  layers: [],
  
  zoom: 1,
  gridEnabled: false,
  snapEnabled: true,
  
  history: {
    past: [],
    future: []
  },
  
  setCanvas: (canvas) => {
    set({ canvas });
    if (canvas) {
      get().syncLayers();
    }
  },
  
  setActiveTool: (activeTool) => set({ activeTool }),
  
  setActiveProject: (activeProject) => {
    set({ activeProject, saveStatus: 'saved' });
  },
  
  updateProjectMetadata: async (updates) => {
    const { activeProject, canvas } = get();
    if (!activeProject) return;
    
    const updated = {
      ...activeProject,
      ...updates,
      updatedAt: Date.now()
    };
    
    set({ activeProject: updated, saveStatus: 'saving' });
    
    if (canvas && updates.backgroundColor) {
      canvas.backgroundColor = updates.backgroundColor;
      canvas.requestRenderAll();
    }
    
    await saveProject(updated);
    await get().loadAllProjects();
    set({ saveStatus: 'saved' });
  },
  
  loadAllProjects: async () => {
    const projs = await getAllProjects();
    set({ allProjects: projs });
  },
  
  createNewDesign: async (title, width, height, bg, json) => {
    set({ saveStatus: 'saving' });
    const newProj = await createNewProject(title, width, height, bg, json);
    await get().loadAllProjects();
    set({ activeProject: newProj, saveStatus: 'saved' });
    return newProj;
  },
  
  setSelectedObject: (selectedObject) => set({ selectedObject }),
  
  syncLayers: () => {
    const { canvas } = get();
    if (!canvas) {
      set({ layers: [] });
      return;
    }
    
    const objects = canvas.getObjects();
    const layers: LayerItem[] = objects.map((obj, idx) => {
      let type: LayerItem['type'] = 'other';
      if (obj instanceof fabric.Textbox || obj instanceof fabric.IText || obj instanceof fabric.Text) {
        type = 'text';
      } else if (obj instanceof fabric.Rect) {
        type = 'rect';
      } else if (obj instanceof fabric.Circle) {
        type = 'circle';
      } else if (obj instanceof fabric.Triangle) {
        type = 'triangle';
      } else if (obj instanceof fabric.Image) {
        type = 'image';
      } else if (obj instanceof fabric.Group) {
        type = 'group';
      }
      
      const textVal = (obj as any).text;
      const defaultName = textVal
        ? `"${textVal.substring(0, 15)}${textVal.length > 15 ? '...' : ''}"`
        : `${type.charAt(0).toUpperCase() + type.slice(1)} Layer #${idx + 1}`;
      
      return {
        id: (obj as any).id || `layer_${idx}_${Date.now()}`,
        name: (obj as any).layerName || defaultName,
        type,
        visible: obj.visible !== false,
        locked: !obj.selectable && !obj.evented,
        opacity: obj.opacity || 1,
        zIndex: idx
      };
    }).reverse(); // Front layer at top of panel
    
    set({ layers });
  },
  
  setZoom: (zoomVal) => {
    const { canvas } = get();
    const clamped = Math.max(0.1, Math.min(3, zoomVal));
    set({ zoom: clamped });
    
    if (canvas) {
      canvas.setZoom(clamped);
      canvas.requestRenderAll();
    }
  },
  
  toggleGrid: () => set((state) => ({ gridEnabled: !state.gridEnabled })),
  toggleSnap: () => set((state) => ({ snapEnabled: !state.snapEnabled })),
  
  pushHistory: (jsonState) => {
    const { canvas, history } = get();
    if (!canvas && !jsonState) return;
    
    const currentState = jsonState || JSON.stringify((canvas as any)?.toJSON(['id', 'layerName', 'selectable', 'evented']));
    
    // Prevent duplicate history pushes if nothing changed
    if (history.past.length > 0 && history.past[history.past.length - 1] === currentState) {
      return;
    }
    
    const newPast = [...history.past, currentState];
    if (newPast.length > 30) newPast.shift(); // Max 30 states
    
    set({
      history: {
        past: newPast,
        future: []
      },
      saveStatus: 'unsaved'
    });
    
    // Auto-save debounce trigger
    get().triggerSave();
  },
  
  undo: () => {
    const { canvas, history } = get();
    if (!canvas || history.past.length <= 1) return;
    
    const current = history.past[history.past.length - 1];
    const previous = history.past[history.past.length - 2];
    
    const newPast = history.past.slice(0, -1);
    const newFuture = [current, ...history.future];
    
    set({
      history: {
        past: newPast,
        future: newFuture
      }
    });
    
    canvas.loadFromJSON(JSON.parse(previous)).then(() => {
      canvas.requestRenderAll();
      get().syncLayers();
      get().triggerSave();
    });
  },
  
  redo: () => {
    const { canvas, history } = get();
    if (!canvas || history.future.length === 0) return;
    
    const next = history.future[0];
    const newFuture = history.future.slice(1);
    const newPast = [...history.past, next];
    
    set({
      history: {
        past: newPast,
        future: newFuture
      }
    });
    
    canvas.loadFromJSON(JSON.parse(next)).then(() => {
      canvas.requestRenderAll();
      get().syncLayers();
      get().triggerSave();
    });
  },
  
  resetHistory: (initialState) => {
    const { canvas } = get();
    const stateStr = initialState || JSON.stringify((canvas as any)?.toJSON(['id', 'layerName', 'selectable', 'evented']) || {});
    set({
      history: {
        past: [stateStr],
        future: []
      }
    });
  },
  
  triggerSave: async () => {
    const { activeProject, canvas } = get();
    if (!activeProject || !canvas) return;
    
    set({ saveStatus: 'saving' });
    try {
      const jsonStr = JSON.stringify((canvas as any).toJSON(['id', 'layerName', 'selectable', 'evented']));
      const updated: DesignProject = {
        ...activeProject,
        canvasJson: jsonStr,
        updatedAt: Date.now()
      };
      
      await saveProject(updated);
      set({ activeProject: updated, saveStatus: 'saved' });
    } catch (e) {
      console.error('Auto-save error:', e);
      set({ saveStatus: 'unsaved' });
    }
  }
}));
