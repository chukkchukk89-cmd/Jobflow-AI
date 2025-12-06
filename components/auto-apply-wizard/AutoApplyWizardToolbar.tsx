import React from 'react';
import { X, Shield } from 'lucide-react';
import { Job } from '../../types';

interface AutoApplyWizardToolbarProps {
  job: Job;
  onClose: () => void;
}

export const AutoApplyWizardToolbar: React.FC<AutoApplyWizardToolbarProps> = ({ job, onClose }) => {
  return (
    <div className="bg-zinc-800 p-3 flex items-center gap-3 border-b border-zinc-700">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-red-500/50" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
        <div className="w-3 h-3 rounded-full bg-green-500/50" />
      </div>
      <div className="flex-1 bg-zinc-900 rounded px-3 py-1.5 text-xs text-zinc-400 flex items-center gap-2 font-mono">
        <Shield className="w-3 h-3 text-green-500" />
        <span className="truncate">https://careers.{job.company.toLowerCase().replace(/\s/g, '')}.com/apply/{job.id.substring(0, 8)}</span>
      </div>
      <button onClick={onClose} className="p-1 hover:bg-zinc-700 rounded text-zinc-400">
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};
