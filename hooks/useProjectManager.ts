import { Project, UserProfile } from '../types';

export const useProjectManager = (
  setFormData: React.Dispatch<React.SetStateAction<UserProfile>>
) => {
  const addProject = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: 'New Project',
      role: 'Contributor',
      period: '2023',
      description: 'Brief description of the project and your contribution.',
      technologies: [],
      featured: true,
    };
    setFormData(prev => ({
      ...prev,
      projects: [...(prev.projects || []), newProject],
    }));
  };

  const removeProject = (id: string) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects?.filter(p => p.id !== id),
    }));
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setFormData(prev => ({
      ...prev,
      projects: prev.projects?.map(p =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
  };

  return {
    addProject,
    removeProject,
    updateProject,
  };
};