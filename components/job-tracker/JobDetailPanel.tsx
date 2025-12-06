
import React, { useState } from 'react';
import { Job, UserProfile } from '../../types';
import { ChevronRight } from 'lucide-react';
import JobDetailOverview from './JobDetailOverview';
import ApplicationStudio from './ApplicationStudio';

interface JobDetailPanelProps {
  job: Job;
  userProfile: UserProfile;
  onClose: () => void;
  onUpdateJobData: (job: Job) => void;
  onJobUpdate: (job: Job) => void;
}

const JobDetailPanel: React.FC<JobDetailPanelProps> = ({ job, userProfile, onClose, onUpdateJobData, onJobUpdate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'application'>('overview');

  return (
    <div className="w-[600px] border-l border-zinc-800 bg-surface h-full overflow-y-auto flex flex-col shadow-2xl z-10 animate-in slide-in-from-right duration-300">
      <div className="p-6 border-b border-zinc-800 sticky top-0 bg-surface/95 backdrop-blur z-20">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 pr-4">
            <h2 className="text-xl font-bold text-white leading-snug">{job.title}</h2>
            <p className="text-primary font-medium">{job.company}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded text-zinc-500 hover:text-white">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 text-sm font-medium py-2 rounded-lg transition-colors border ${
              activeTab === 'overview'
                ? 'bg-zinc-800 text-white border-zinc-700'
                : 'text-zinc-500 border-transparent hover:text-zinc-300'
            }`}
          >
            Deep Analysis
          </button>
          <button
            onClick={() => setActiveTab('application')}
            className={`flex-1 text-sm font-medium py-2 rounded-lg transition-colors border ${
              activeTab === 'application'
                ? 'bg-zinc-800 text-white border-zinc-700'
                : 'text-zinc-500 border-transparent hover:text-zinc-300'
            }`}
          >
            Application Studio
          </button>
        </div>
      </div>

      <div className="p-6 flex-1">
        {activeTab === 'overview' && <JobDetailOverview job={job} />}
        {activeTab === 'application' && (
          <ApplicationStudio
            job={job}
            userProfile={userProfile}
            onUpdateJobData={onUpdateJobData}
            onJobUpdate={onJobUpdate}
          />
        )}
      </div>
    </div>
  );
};

export default JobDetailPanel;
