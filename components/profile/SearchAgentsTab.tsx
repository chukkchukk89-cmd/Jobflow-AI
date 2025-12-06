
import React from 'react';
import { UserProfile, SearchAgent, ExperienceLevel } from '../../types';
import { Plus, Trash2 } from 'lucide-react';

interface SearchAgentsTabProps {
  formData: UserProfile;
  updateAgent: (id: string, updates: Partial<SearchAgent>) => void;
  removeAgent: (id: string) => void;
  addAgent: () => void;
}

const EXPERIENCE_LEVELS: { value: ExperienceLevel; label: string; description: string }[] = [
  { value: 'early-career', label: 'Early-Career', description: 'Building foundational skills & impact' },
  { value: 'intermediate', label: 'Intermediate', description: 'Proven expertise & contribution' },
  { value: 'experienced', label: 'Experienced', description: 'Advanced technical depth & leadership' },
  { value: 'leadership', label: 'Leadership', description: 'Strategic direction & team impact' },
];

const SearchAgentsTab: React.FC<SearchAgentsTabProps> = ({ formData, updateAgent, removeAgent, addAgent }) => {
  return (
    <div className="space-y-4">
      {formData.searchAgents.map(agent => (
        <div key={agent.id} className="bg-surface border border-zinc-800 rounded-2xl p-4 relative group">
            <button onClick={() => removeAgent(agent.id)} className="absolute top-3 right-3 p-1.5 text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"><Trash2 className="w-4 h-4" /></button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input value={agent.role} onChange={e => updateAgent(agent.id, { role: e.target.value })} placeholder="Role (e.g. Senior Frontend Developer)" className="bg-zinc-900 border border-zinc-700 rounded-lg p-2 md:col-span-2" />
                <input value={agent.location} onChange={e => updateAgent(agent.id, { location: e.target.value })} placeholder="Location" className="bg-zinc-900 border border-zinc-700 rounded-lg p-2" />
                <div className="md:col-span-2">
                  <label className="text-xs text-zinc-400 block mb-2">Experience Level</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {EXPERIENCE_LEVELS.map(level => (
                      <button
                        key={level.value}
                        onClick={() => updateAgent(agent.id, { experienceLevel: level.value })}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          agent.experienceLevel === level.value
                            ? 'bg-primary text-white'
                            : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
                        }`}
                        title={level.description}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input value={agent.salary || ''} onChange={e => updateAgent(agent.id, { salary: e.target.value })} placeholder="Salary (e.g. >150k USD)" className="bg-zinc-900 border border-zinc-700 rounded-lg p-2" />
                <input 
                    value={agent.field?.join(', ') || ''} 
                    onChange={e => updateAgent(agent.id, { field: e.target.value.split(',').map(s => s.trim()) })} 
                    placeholder="Field (e.g. FinTech, HealthTech)" 
                    className="bg-zinc-900 border border-zinc-700 rounded-lg p-2" 
                />
                <input 
                    value={agent.vibe?.join(', ') || ''} 
                    onChange={e => updateAgent(agent.id, { vibe: e.target.value.split(',').map(s => s.trim()) })} 
                    placeholder="Vibe (e.g. startup, corporate)" 
                    className="bg-zinc-900 border border-zinc-700 rounded-lg p-2" 
                />
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={agent.remote} onChange={e => updateAgent(agent.id, { remote: e.target.checked })} id={`remote-${agent.id}`} />
                        <label htmlFor={`remote-${agent.id}`}>Remote</label>
                    </div>
                     <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={agent.isActive} onChange={e => updateAgent(agent.id, { isActive: e.target.checked })} id={`active-${agent.id}`} />
                        <label htmlFor={`active-${agent.id}`}>Active</label>
                    </div>
                </div>
            </div>
        </div>
      ))}
      <button onClick={addAgent} className="w-full border-2 border-dashed border-zinc-700 hover:border-zinc-600 text-zinc-500 hover:text-zinc-400 rounded-xl p-4 flex items-center justify-center gap-2">
        <Plus className="w-5 h-5" /> Add Search Agent
      </button>
    </div>
  );
};

export default SearchAgentsTab;
