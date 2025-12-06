import React from 'react';
import { Terminal, Shield, Globe, CheckCircle, AlertTriangle, XCircle, Zap } from 'lucide-react';
import { LogEntry } from '../../types';

interface AutoPilotTerminalProps {
  logs: LogEntry[];
  logsEndRef: React.RefObject<HTMLDivElement>;
}

export const AutoPilotTerminal: React.FC<AutoPilotTerminalProps> = ({ logs, logsEndRef }) => {
  return (
    <div className="col-span-1 lg:col-span-2 bg-black rounded-2xl border border-zinc-800 flex flex-col shadow-2xl overflow-hidden">
      <div className="p-3 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-zinc-400" />
          <span className="text-sm font-mono text-zinc-400">execution_log.sh</span>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto font-mono text-sm space-y-1 custom-scrollbar bg-black/90 backdrop-blur">
        {logs.length === 0 && (
          <div className="text-zinc-700 mt-20 text-center">
            <Shield className="w-12 h-12 mx-auto mb-4 opacity-20" />
            System Idle. Ready to deploy agents.
          </div>
        )}
        {logs.map((log, idx) => {
          const Icon = {
            info: Globe,
            success: CheckCircle,
            warning: AlertTriangle,
            error: XCircle,
            action: Zap,
          }[log.type];

          const color = {
            info: 'text-zinc-400',
            success: 'text-emerald-400',
            warning: 'text-amber-400',
            error: 'text-red-400',
            action: 'text-blue-400',
          }[log.type];

          return (
            <div key={idx} className="flex gap-3 items-start p-2 rounded-lg hover:bg-zinc-900/50 transition-colors animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center gap-2 text-zinc-600 shrink-0 w-28">
                <Icon className={`w-4 h-4 ${color}`} />
                <span>{new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
              </div>
              <div className="flex-1 break-words font-sans">
                {log.agentName && (
                  <span className="text-secondary font-bold mr-2">[{log.agentName}]</span>
                )}
                <span className={color}>
                  {log.message}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={logsEndRef} />
      </div>
    </div>
  );
};
