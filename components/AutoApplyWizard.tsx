
import React from 'react';
import { Job, UserProfile } from '../types';
import { useAutoApply } from '../hooks/useAutoApply';
import { AutoApplyWizardToolbar } from './auto-apply-wizard/AutoApplyWizardToolbar';
import { AutoApplyWizardSimulationView } from './auto-apply-wizard/AutoApplyWizardSimulationView';
import { AutoApplyWizardLogs } from './auto-apply-wizard/AutoApplyWizardLogs';

interface AutoApplyWizardProps {
  job: Job;
  profile: UserProfile;
  onClose: () => void;
  onComplete: (sessionData: Job['autoApply']) => void;
}

const AutoApplyWizard: React.FC<AutoApplyWizardProps> = ({ job, profile, onClose, onComplete }) => {
  const {
    stage,
    logs,
    formFields,
    screenshot,
    logsEndRef,
    handleFieldChange,
    handleSubmit,
  } = useAutoApply(job, profile, onComplete);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl bg-zinc-900 rounded-xl border border-zinc-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <AutoApplyWizardToolbar job={job} onClose={onClose} />
        <div className="flex flex-1 overflow-hidden">
          <AutoApplyWizardSimulationView
            job={job}
            profile={profile}
            stage={stage}
            formFields={formFields}
            handleFieldChange={handleFieldChange}
            handleSubmit={handleSubmit}
          />
          <AutoApplyWizardLogs
            logs={logs}
            logsEndRef={logsEndRef}
            stage={stage}
            screenshot={screenshot}
          />
        </div>
      </div>
    </div>
  );
};

export default AutoApplyWizard;
