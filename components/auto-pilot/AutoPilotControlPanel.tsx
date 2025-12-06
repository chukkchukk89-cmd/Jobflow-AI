import React from 'react';
import { Play, Square, Layers } from 'lucide-react';
import { UserProfile } from '../../types';

interface AutoPilotControlPanelProps {
  userProfile: UserProfile;
  processedCount: number;
  isRunning: boolean;
  runAutoPilot: () => void;
}

export const AutoPilotControlPanel: React.FC<AutoPilotControlPanelProps> = ({
  userProfile,
  processedCount,
  isRunning,
  runAutoPilot,
}) => {
  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6 gap-4">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1 flex items-center gap-3">
          <Layers className="w-8 h-8 text-primary" />
          Command Center
        </h1>
        <p className="text-zinc-400">Orchestrate your automated job hunt agents.</p>
      </div>

      <div className="flex items-center gap-4 bg-zinc-900 p-2 rounded-xl border border-zinc-800">
        <div className="px-4 border-r border-zinc-800">
          <span className="block text-xs text-zinc-500 uppercase font-bold">Active Agents</span>
          <span className="text-xl font-mono text-white">{userProfile.searchAgents.filter(a => a.isActive).length}</span>
        </div>
        <div className="px-4">
          <span className="block text-xs text-zinc-500 uppercase font-bold">Jobs Processed</span>
          <span className="text-xl font-mono text-primary">{processedCount}</span>
        </div>
        <button
          onClick={runAutoPilot}
          className={`px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all ${
            isRunning
              ? 'bg-red-500/10 text-red-500 border border-red-500/50 hover:bg-red-500/20'
              : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25'
          }`}
        >
          {isRunning ? <Square className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
          {isRunning ? 'HALT SYSTEM' : 'RUN ALL AGENTS'}
        </button>
      </div>
    </div>
  );
};
