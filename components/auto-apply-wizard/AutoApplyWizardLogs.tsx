import React from 'react';
import { Cpu, Camera } from 'lucide-react';

interface AutoApplyWizardLogsProps {
  logs: string[];
  logsEndRef: React.RefObject<HTMLDivElement>;
  stage: 'initializing' | 'analyzing' | 'filling' | 'review' | 'submitting' | 'success';
  screenshot: string | null;
}

export const AutoApplyWizardLogs: React.FC<AutoApplyWizardLogsProps> = ({ logs, logsEndRef, stage, screenshot }) => {
  return (
    <div className="w-80 bg-zinc-950 border-l border-zinc-800 flex flex-col">
      <div className="p-3 border-b border-zinc-800 font-mono text-xs text-zinc-400 uppercase font-bold flex items-center gap-2">
        <Cpu className="w-3 h-3" /> Agent Logs
      </div>
      <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-2 text-green-400/80 custom-scrollbar">
        {logs.map((log, i) => (
          <div key={i} className="break-words">{log}</div>
        ))}
        <div ref={logsEndRef} />
      </div>
      {stage === 'success' && (
        <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
          <div className="text-xs font-bold text-zinc-500 uppercase mb-2 flex items-center gap-2">
            <Camera className="w-3 h-3" /> Proof of Apply
          </div>
          {screenshot && (
            <img src={screenshot} alt="Proof" className="w-full rounded border border-zinc-700 opacity-80 hover:opacity-100 transition-opacity" />
          )}
        </div>
      )}
    </div>
  );
};
