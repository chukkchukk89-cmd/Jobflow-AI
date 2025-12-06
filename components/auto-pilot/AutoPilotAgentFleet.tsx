import React from 'react';
import { Bot, Activity, Globe, Zap } from 'lucide-react';
import { UserProfile } from '../../types';

interface AutoPilotAgentFleetProps {
  userProfile: UserProfile;
  currentAgentId: string | null;
}

export const AutoPilotAgentFleet: React.FC<AutoPilotAgentFleetProps> = ({ userProfile, currentAgentId }) => {
  return (
    <div className="col-span-1 bg-surface rounded-2xl border border-zinc-800 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-zinc-800 bg-zinc-900/50">
        <h3 className="font-semibold flex items-center gap-2 text-zinc-300">
          <Bot className="w-4 h-4 text-secondary" />
          Agent Fleet
        </h3>
      </div>
      <div className="p-4 space-y-3 overflow-y-auto">
        {userProfile.searchAgents.map(agent => (
          <div
            key={agent.id}
            className={`p-4 rounded-xl border transition-all ${
              currentAgentId === agent.id
                ? 'bg-primary/10 border-primary/50 shadow-[0_0_15px_rgba(99,102,241,0.15)]'
                : (agent.isActive ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-900/50 border-zinc-800 opacity-60')
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-white">{agent.name}</span>
              {currentAgentId === agent.id && <Activity className="w-4 h-4 text-primary animate-pulse" />}
            </div>
            <div className="text-xs text-zinc-400 flex flex-col gap-1">
              <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {agent.location} {agent.remote ? '(Remote)' : ''}</span>
              <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> {agent.frequency} scan</span>
            </div>
          </div>
        ))}
        {userProfile.searchAgents.length === 0 && (
          <div className="text-center text-zinc-500 py-10 italic">No agents configured.</div>
        )}
      </div>
    </div>
  );
};
