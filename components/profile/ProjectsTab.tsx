import React from 'react';
import { UserProfile, Project } from '../../types';
import { Plus, Trash2, FolderGit2, Calendar, Link as LinkIcon, Star, Code } from 'lucide-react'; // NEW: Added Code for EmptyState
import EmptyState from '../../components/EmptyState'; // NEW

interface ProjectsTabProps {
  formData: UserProfile;
  updateProject: (id: string, updates: Partial<Project>) => void;
  removeProject: (id: string) => void;
  addProject: () => void;
}

const ProjectsTab: React.FC<ProjectsTabProps> = ({ formData, updateProject, removeProject, addProject }) => {
  return (
    <div className="space-y-6">
      {formData.projects && formData.projects.length > 0 ? (
        (formData.projects || []).map(project => (
          <div key={project.id} className={`bg-surface border rounded-2xl p-5 relative group transition-all hover:border-zinc-600 ${project.featured ? 'border-primary/30' : 'border-zinc-800'}`}>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                  onClick={() => updateProject(project.id, { featured: !project.featured })}
                  className={`p-2 rounded-lg transition-all ${project.featured ? 'text-yellow-400 bg-yellow-400/10' : 'text-zinc-600 hover:text-yellow-400 hover:bg-yellow-400/10'}`}
                  title="Toggle Featured"
              >
                  <Star className={`w-4 h-4 ${project.featured ? 'fill-yellow-400' : ''}`} />
              </button>
              <button onClick={() => removeProject(project.id)} className="p-2 text-zinc-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pr-20">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <FolderGit2 className="w-5 h-5 text-primary" />
                    <input
                      value={project.name}
                      onChange={e => updateProject(project.id, { name: e.target.value })}
                      placeholder="Project Name"
                      className="bg-transparent text-lg font-semibold text-white placeholder-zinc-500 border-none focus:ring-0 p-0 w-full"
                    />
                </div>
                
                <div className="flex gap-2">
                  <input
                    value={project.role}
                    onChange={e => updateProject(project.id, { role: e.target.value })}
                    placeholder="Your Role (e.g. Creator, Lead)"
                    className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                  <div className="relative w-full">
                    <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                    <input
                      value={project.period}
                      onChange={e => updateProject(project.id, { period: e.target.value })}
                      placeholder="Period (e.g. 2023)"
                      className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="relative w-full">
                    <LinkIcon className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                    <input
                      value={project.link || ''}
                      onChange={e => updateProject(project.id, { link: e.target.value })}
                      placeholder="Project Link / GitHub URL"
                      className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                  </div>
              </div>

              <div className="space-y-2">
                <textarea
                  value={project.description}
                  onChange={e => updateProject(project.id, { description: e.target.value })}
                  placeholder="Describe the project, challenges solved, and impact..."
                  className="bg-zinc-900/50 border border-zinc-700 rounded-lg p-3 text-sm w-full h-[140px] resize-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
                <input
                    value={project.technologies.join(', ')}
                    onChange={e => updateProject(project.id, { technologies: e.target.value.split(',').map(t => t.trim()) })}
                    placeholder="Tech Stack (comma separated)"
                    className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>
          </div>
        ))
      ) : (
        <EmptyState 
          title="Showcase Your Work!" 
          description="Projects are a powerful way to demonstrate your skills and passion, especially for technical roles. Add your side projects, open-source contributions, or significant work initiatives here."
          illustration={<Code className="w-12 h-12 text-zinc-500" />}
        />
      )}
      <button onClick={addProject} className="w-full border-2 border-dashed border-zinc-800 hover:border-zinc-700 text-zinc-500 hover:text-zinc-400 rounded-xl p-4 flex items-center justify-center gap-2 transition-all group">
        <div className="p-2 bg-zinc-800 rounded-full group-hover:scale-110 transition-transform">
          <Plus className="w-5 h-5" />
        </div>
        <span className="font-medium">Add Project</span>
      </button>
    </div>
  );
};

export default ProjectsTab;