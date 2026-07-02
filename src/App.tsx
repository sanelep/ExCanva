import { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { SidebarPanel } from './components/layout/SidebarPanel';
import { CanvasWorkspace } from './components/canvas/CanvasWorkspace';
import { ZoomBar } from './components/canvas/ZoomBar';
import { PropertyInspector } from './components/panels/PropertyInspector';
import { ExportModal } from './components/modals/ExportModal';
import { ProjectManagerModal } from './components/modals/ProjectManagerModal';
import { ShortcutsModal } from './components/modals/ShortcutsModal';
import { ShareModal } from './components/modals/ShareModal';
import { useEditorStore } from './store/useEditorStore';
import { TEMPLATES } from './data/templates';
import { addTextElement, addShapeElement } from './utils/canvasHelpers';

export function App() {
  const { 
    loadAllProjects, 
    allProjects, 
    activeProject, 
    setActiveProject, 
    createNewDesign,
    canvas,
    syncLayers,
    pushHistory
  } = useEditorStore();

  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize projects on startup
  useEffect(() => {
    const initApp = async () => {
      await loadAllProjects();
      setIsLoaded(true);
    };
    initApp();
  }, []);

  // Set initial project or create sample project
  useEffect(() => {
    if (!isLoaded) return;

    if (!activeProject) {
      if (allProjects.length > 0) {
        setActiveProject(allProjects[0]);
      } else {
        // Launch default sample design with template elements
        const tpl = TEMPLATES[0]; // Future Tech Summit 2026
        createNewDesign(tpl.title, tpl.width, tpl.height, tpl.backgroundColor).then(() => {
          if (canvas) {
            canvas.clear();
            canvas.backgroundColor = tpl.backgroundColor;
            for (const el of tpl.elements) {
              if (el.type === 'text') {
                addTextElement(canvas, el.options.text || 'Text', el.options);
              } else if (el.type === 'rect' || el.type === 'circle' || el.type === 'triangle') {
                addShapeElement(canvas, el.type as any, el.options);
              }
            }
            canvas.requestRenderAll();
            syncLayers();
            pushHistory();
          }
        });
      }
    }
  }, [isLoaded, activeProject, allProjects, canvas]);

  return (
    <div className="flex flex-col h-screen w-screen bg-[#0f1117] text-white overflow-hidden select-none font-sans">
      {/* Top Navigation Bar */}
      <Navbar
        onOpenExport={() => setIsExportOpen(true)}
        onOpenNewProject={() => setIsNewProjectOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
      />

      {/* Contextual Property Inspector (Appears dynamically when elements are selected) */}
      <PropertyInspector />

      {/* Main Workspace Layout */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Icon Dock */}
        <Sidebar />

        {/* Expanding Tool Drawer */}
        <SidebarPanel />

        {/* Interactive Fabric.js Viewport */}
        <CanvasWorkspace />

        {/* Bottom-right Zoom & Viewport Controls */}
        <ZoomBar onOpenShortcuts={() => setIsShortcutsOpen(true)} />
      </div>

      {/* Modals */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />

      <ProjectManagerModal
        isOpen={isNewProjectOpen}
        onClose={() => setIsNewProjectOpen(false)}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />
    </div>
  );
}

export default App;
