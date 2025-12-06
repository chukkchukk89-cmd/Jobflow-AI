
import React from 'react';
import { Job, UserProfile } from '../types';
import { useAutoPilot } from '../hooks/useAutoPilot';
import { AutoPilotControlPanel } from './auto-pilot/AutoPilotControlPanel';
import { AutoPilotAgentFleet } from './auto-pilot/AutoPilotAgentFleet';
import { AutoPilotTerminal } from './auto-pilot/AutoPilotTerminal';

interface AutoPilotProps {
  userProfile: UserProfile;
  onJobsFound: (jobs: Job[]) => void;
  existingJobs: Job[];
}

const AutoPilot: React.FC<AutoPilotProps> = ({ userProfile, onJobsFound, existingJobs }) => {
  const {
    isRunning,
    logs,
    currentAgentId,
    processedCount,
    logsEndRef,
    runAutoPilot,
  } = useAutoPilot(userProfile, onJobsFound, existingJobs);

  return (
    <div className="h-full flex flex-col bg-background text-white p-6 overflow-hidden">
      <AutoPilotControlPanel
        userProfile={userProfile}
        processedCount={processedCount}
        isRunning={isRunning}
        runAutoPilot={runAutoPilot}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <AutoPilotAgentFleet
          userProfile={userProfile}
          currentAgentId={currentAgentId}
        />
        <AutoPilotTerminal
          logs={logs}
          logsEndRef={logsEndRef}
        />
      </div>
    </div>
  );
};

export default AutoPilot;

