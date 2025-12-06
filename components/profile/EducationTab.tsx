import React, { useState } from 'react';
import { UserProfile, EducationBlock } from '../../types';
import { Plus, Trash2, GraduationCap, MapPin, Calendar, BookOpenText } from 'lucide-react';

interface EducationTabProps {
  formData: UserProfile;
  updateBlock: (id: string, updates: Partial<EducationBlock>) => void;
  removeBlock: (id: string) => void;
  addEducationBlock: () => void;
}

const EducationTab: React.FC<EducationTabProps> = ({ formData, updateBlock, removeBlock, addEducationBlock }) => {
  return (
    <div className="space-y-6">
      {(formData.educationBlocks || []).map(block => (
        <div key={block.id} className="bg-surface border border-zinc-800 rounded-2xl p-5 relative group transition-all hover:border-zinc-700">
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button onClick={() => removeBlock(block.id)} className="p-2 text-zinc-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pr-12">
            <div className="space-y-4">
              <input
                value={block.institution}
                onChange={e => updateBlock(block.id, { institution: e.target.value })}
                placeholder="Institution Name (e.g., University of XYZ)"
                className="bg-transparent text-lg font-semibold text-white placeholder-zinc-500 border-none focus:ring-0 p-0 w-full"
              />
              <div className="flex gap-2">
                <input
                  value={block.degree}
                  onChange={e => updateBlock(block.id, { degree: e.target.value })}
                  placeholder="Degree (e.g., B.S., M.A.)"
                  className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
                <div className="relative w-full">
                  <BookOpenText className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                  <input
                    value={block.fieldOfStudy || ''}
                    onChange={e => updateBlock(block.id, { fieldOfStudy: e.target.value })}
                    placeholder="Field of Study"
                    className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="relative w-full">
                  <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                  <input
                    value={block.period}
                    onChange={e => updateBlock(block.id, { period: e.target.value })}
                    placeholder="Period (e.g., 2018 - 2022)"
                    className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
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
                value={block.gpa || ''}
                onChange={e => updateBlock(block.id, { gpa: e.target.value })}
                placeholder="GPA (optional)"
                className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-zinc-400 uppercase tracking-wider font-medium">
                <GraduationCap className="w-3 h-3" /> Notes & Honors
              </div>
              <textarea
                value={block.notes || ''}
                onChange={e => updateBlock(block.id, { notes: e.target.value })}
                placeholder="e.g., Dean's List, Relevant Coursework, Thesis Title, Academic Awards..."
                className="bg-zinc-900/50 border border-zinc-700 rounded-lg p-3 text-sm w-full h-[150px] resize-none focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>
          </div>
        </div>
      ))}
      <button onClick={addEducationBlock} className="w-full border-2 border-dashed border-zinc-800 hover:border-zinc-700 text-zinc-500 hover:text-zinc-400 rounded-xl p-4 flex items-center justify-center gap-2 transition-all group">
        <div className="p-2 bg-zinc-800 rounded-full group-hover:scale-110 transition-transform">
          <Plus className="w-5 h-5" />
        </div>
        <span className="font-medium">Add Education</span>
      </button>
    </div>
  );
};

export default EducationTab;