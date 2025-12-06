
import React, { useState } from 'react';
import { UserProfile, ExperienceBlock } from '../../types';
import { Plus, Trash2, Sparkles, LoaderCircle, MapPin, AlignLeft, List, Trophy, Info } from 'lucide-react';

interface ExperienceTabProps {
  formData: UserProfile;
  updateBlock: (id: string, updates: Partial<ExperienceBlock>) => void;
  removeBlock: (id: string) => void;
  addExperienceBlock: () => void;
  generateAchievements: (id: string, role: string, company: string, responsibilities?: string, summary?: string) => void;
  enhanceAchievements?: (id: string, currentText: string) => void;
  isGeneratingAchievements: string | null;
}

const ExperienceTab: React.FC<ExperienceTabProps> = ({ formData, updateBlock, removeBlock, addExperienceBlock, generateAchievements, enhanceAchievements, isGeneratingAchievements }) => {
  const [expandedBlock, setExpandedBlock] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedBlock(expandedBlock === id ? null : id);
  };

  return (
    <div className="space-y-6">
       <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-100/90">
            <strong className="block text-blue-300 mb-1">Why separate Responsibilities from Achievements?</strong>
            Resumes that focus on <b>Achievements</b> (what you changed/improved) outperform those that list <b>Responsibilities</b> (what you were supposed to do). Use the "Responsibilities" box for context, but focus your energy on the "Workplace Achievements" section to drive your resume.
          </div>
       </div>

      {(formData.experienceBlocks || []).map(block => (
        <div key={block.id} className="bg-surface border border-zinc-800 rounded-2xl p-5 relative group transition-all hover:border-zinc-700">
            <div className="absolute top-4 right-4 flex items-center gap-2">
                 <button onClick={() => removeBlock(block.id)} className="p-2 text-zinc-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
            </div>

            {/* Header / Summary Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pr-12">
                <div className="space-y-4">
                     <input 
                        value={block.role} 
                        onChange={e => updateBlock(block.id, { role: e.target.value })} 
                        placeholder="Job Title" 
                        className="bg-transparent text-lg font-semibold text-white placeholder-zinc-500 border-none focus:ring-0 p-0 w-full" 
                     />
                     <div className="flex gap-2">
                        <input 
                            value={block.company} 
                            onChange={e => updateBlock(block.id, { company: e.target.value })} 
                            placeholder="Company Name" 
                            className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                        />
                        <div className="relative w-full">
                            <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                            <input 
                                value={block.location || ''} 
                                onChange={e => updateBlock(block.id, { location: e.target.value })} 
                                placeholder="Location" 
                                className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                            />
                        </div>
                     </div>
                     <input 
                        value={block.period} 
                        onChange={e => updateBlock(block.id, { period: e.target.value })} 
                        placeholder="Employment Period (e.g. 2021 - Present)" 
                        className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                     />
                </div>

                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-400 uppercase tracking-wider font-medium">
                        <AlignLeft className="w-3 h-3" /> Role Summary & Context
                    </div>
                    <textarea 
                        value={block.summary || ''} 
                        onChange={e => updateBlock(block.id, { summary: e.target.value })} 
                        placeholder="Briefly describe the company and the primary goal of your role..." 
                        className="bg-zinc-900/50 border border-zinc-700 rounded-lg p-3 text-sm w-full h-[116px] resize-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                    />
                </div>
            </div>
            
            <hr className="border-zinc-800/50 my-6" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Responsibilities Column */}
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-400 uppercase tracking-wider font-medium">
                        <List className="w-3 h-3" /> Core Responsibilities
                    </div>
                    <textarea 
                        value={block.responsibilities || ''} 
                        onChange={e => updateBlock(block.id, { responsibilities: e.target.value })} 
                        placeholder="• Managed daily standups&#10;• Code reviews&#10;• Sprint planning" 
                        className="bg-zinc-900/30 border border-zinc-800 rounded-lg p-3 text-sm w-full h-48 resize-none focus:border-zinc-600 outline-none transition-all text-zinc-300" 
                    />
                </div>

                {/* Achievements Column (Highlighted) */}
                <div className="space-y-2">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-yellow-500/80 uppercase tracking-wider font-bold">
                            <Trophy className="w-3 h-3" /> Key Achievements
                        </div>
                        <div className="flex gap-1">
                            <button 
                            onClick={() => enhanceAchievements?.(block.id, block.content)}
                            disabled={!!isGeneratingAchievements || !block.content.trim()}
                            title="Enhance & refine your text"
                            className="p-1.5 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 rounded-md disabled:opacity-50 transition-colors"
                            >
                            <Sparkles className="w-3 h-3" />
                            </button>
                            <button 
                            onClick={() => generateAchievements(block.id, block.role, block.company, block.responsibilities, block.summary)}
                            disabled={!!isGeneratingAchievements}
                            title="Generate new achievements"
                            className="p-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-md disabled:opacity-50 transition-colors"
                            >
                            {isGeneratingAchievements === block.id ? <LoaderCircle className="w-3 h-3 animate-spin" /> : <Plus className="w-3 h-3" />}
                            </button>
                        </div>
                    </div>
                    
                    <div className="relative group/achievements">
                        <textarea 
                            value={block.content} 
                            onChange={e => updateBlock(block.id, { content: e.target.value })} 
                            placeholder="• Increased revenue by X%...&#10;• Reduced latency by Y%..." 
                            className="bg-zinc-900 border border-yellow-500/20 rounded-lg p-3 text-sm w-full h-48 focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 outline-none transition-all" 
                        />
                        <div className="absolute bottom-2 right-2 text-[10px] text-zinc-600 pointer-events-none">
                            Focus on impact & metrics
                        </div>
                    </div>
                </div>
            </div>
        </div>
      ))}
      <button onClick={addExperienceBlock} className="w-full border-2 border-dashed border-zinc-800 hover:border-zinc-700 text-zinc-500 hover:text-zinc-400 rounded-xl p-4 flex items-center justify-center gap-2 transition-all group">
        <div className="p-2 bg-zinc-800 rounded-full group-hover:scale-110 transition-transform">
             <Plus className="w-5 h-5" /> 
        </div>
        <span className="font-medium">Add Work Experience</span>
      </button>
    </div>
  );
};

export default ExperienceTab;
