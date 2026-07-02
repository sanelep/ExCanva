import { get, set, del } from 'idb-keyval';
import { DesignProject } from '../types/editor';

const PROJECTS_LIST_KEY = 'express_projects_list_v1';
const PROJECT_PREFIX = 'express_proj_v1_';

export async function getAllProjects(): Promise<DesignProject[]> {
  try {
    const list = await get<string[]>(PROJECTS_LIST_KEY) || [];
    const projects: DesignProject[] = [];
    
    for (const id of list) {
      const proj = await get<DesignProject>(`${PROJECT_PREFIX}${id}`);
      if (proj) {
        projects.push(proj);
      }
    }
    
    // Sort by updatedAt descending
    return projects.sort((a, b) => b.updatedAt - a.updatedAt);
  } catch (err) {
    console.error('Failed to load projects from IndexedDB:', err);
    return [];
  }
}

export async function saveProject(project: DesignProject): Promise<void> {
  try {
    const updatedProject = {
      ...project,
      updatedAt: Date.now()
    };
    
    await set(`${PROJECT_PREFIX}${project.id}`, updatedProject);
    
    const list = await get<string[]>(PROJECTS_LIST_KEY) || [];
    if (!list.includes(project.id)) {
      list.push(project.id);
      await set(PROJECTS_LIST_KEY, list);
    }
  } catch (err) {
    console.error('Failed to save project to IndexedDB:', err);
    throw err;
  }
}

export async function loadProject(id: string): Promise<DesignProject | undefined> {
  try {
    return await get<DesignProject>(`${PROJECT_PREFIX}${id}`);
  } catch (err) {
    console.error(`Failed to load project ${id}:`, err);
    return undefined;
  }
}

export async function deleteProject(id: string): Promise<void> {
  try {
    await del(`${PROJECT_PREFIX}${id}`);
    const list = await get<string[]>(PROJECTS_LIST_KEY) || [];
    const updatedList = list.filter((pid) => pid !== id);
    await set(PROJECTS_LIST_KEY, updatedList);
  } catch (err) {
    console.error(`Failed to delete project ${id}:`, err);
  }
}

export async function createNewProject(
  title: string = 'Untitled Design',
  width: number = 1080,
  height: number = 1080,
  backgroundColor: string = '#18181b',
  initialJson: string = ''
): Promise<DesignProject> {
  const id = `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const project: DesignProject = {
    id,
    title,
    width,
    height,
    backgroundColor,
    canvasJson: initialJson || JSON.stringify({
      version: '7.4.0',
      objects: [],
      background: backgroundColor
    }),
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  
  await saveProject(project);
  return project;
}

export function exportProjectToFile(project: DesignProject): void {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(project, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  const safeTitle = project.title.toLowerCase().replace(/[^a-z0-9]/gi, '_');
  downloadAnchor.setAttribute("download", `${safeTitle || 'design'}.vnac`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export async function importProjectFromFile(file: File): Promise<DesignProject> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content) as DesignProject;
        
        // Generate new ID to avoid collisions
        const newProj: DesignProject = {
          ...parsed,
          id: `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          title: `${parsed.title || 'Imported Design'} (Copy)`,
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        
        await saveProject(newProj);
        resolve(newProj);
      } catch (err) {
        reject(new Error('Invalid project file format (.vnac / .json)'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
