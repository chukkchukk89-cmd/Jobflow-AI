import { useState, useEffect, useRef } from 'react';
import { Job, LogEntry, UserProfile } from '../types';
import { findAndParseJobs, analyzeJobMatch } from '../services/geminiService';

export const useAutoPilot = (
  userProfile: UserProfile,
  onJobsFound: (jobs: Job[]) => void,
  existingJobs: Job[]
) => {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [currentAgentId, setCurrentAgentId] = useState<string | null>(null);
  const [processedCount, setProcessedCount] = useState(0);
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (message: string, type: LogEntry['type'] = 'info', agentName?: string) => {
    setLogs(prev => [...prev, { timestamp: Date.now(), message, type, agentName }]);
  };

  const runAutoPilot = async () => {
    if (isRunning) {
      setIsRunning(false);
      addLog('System halt requested by user.', 'warning');
      return;
    }

    const activeAgents = userProfile.searchAgents.filter(a => a.isActive);
    if (activeAgents.length === 0) {
      addLog('No active Search Agents found. Please configure agents in Profile.', 'error');
      return;
    }

    setIsRunning(true);
    setProcessedCount(0);

    try {
      addLog(`Initializing JobFlow Engine. ${activeAgents.length} Agents queued.`, 'action');

      for (const agent of activeAgents) {
        if (!isRunning) break;

        setCurrentAgentId(agent.id);
        addLog(`Agent "${agent.name}" activated. Searching for new jobs...`, 'action', agent.name);

        await new Promise(r => setTimeout(r, 800));

        let newJobs: Job[] = [];
        try {
          const existingUrls = existingJobs.map(j => j.url).filter(url => !!url) as string[];
          newJobs = await findAndParseJobs(agent, existingUrls);
        } catch (e) {
          addLog(`Agent "${agent.name}" failed during job search. Skipping.`, 'warning', agent.name);
          continue;
        }

        if (newJobs.length === 0) {
          addLog('No new unique jobs found in this cycle.', 'info', agent.name);
          continue;
        }

        addLog(`Found ${newJobs.length} potential jobs. Beginning Deep Analysis & Triage...`, 'success', agent.name);

        const batchResults: Job[] = [];
        for (const job of newJobs) {
          if (!isRunning) break;

          try {
            const analyzed = await analyzeJobMatch(job, userProfile);
            batchResults.push(analyzed);
            setProcessedCount(prev => prev + 1);

            const isScam = analyzed.tags.includes('Scam Risk');
            const isHigh = analyzed.matchScore && analyzed.matchScore > 80;

            addLog(
              `Analyzed: ${analyzed.company} - ${analyzed.matchScore}% Match. [${analyzed.tags.join(', ')}]`,
              isScam ? 'error' : (isHigh ? 'success' : 'info'),
              agent.name
            );
          } catch (err) {
            addLog(`Failed to analyze job: ${job.title} at ${job.company}`, 'error', agent.name);
            console.error(err);
          }
          await new Promise(r => setTimeout(r, 1000));
        }

        if (batchResults.length > 0) {
          onJobsFound(batchResults);
        }
      }

      addLog('All Agents finished cycles. Going to sleep.', 'success');

    } catch (error) {
      addLog(`Critical Error: ${(error as Error).message}`, 'error');
    } finally {
      setIsRunning(false);
      setCurrentAgentId(null);
    }
  };

  return {
    isRunning,
    logs,
    currentAgentId,
    processedCount,
    logsEndRef,
    runAutoPilot,
  };
};
