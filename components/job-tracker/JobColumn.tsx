
import React from 'react';
import { Job, JobStatus } from '../../types';
import JobCard from './JobCard';

interface JobColumnProps {
  column: { id: JobStatus; label: string; color: string };
  jobs: Job[];
  selectedJobId: string | null;
  onSelectJob: (job: Job) => void;
}

const JobColumn: React.FC<JobColumnProps> = ({ column, jobs, selectedJobId, onSelectJob }) => {
  return (
    <div className="w-80 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4 px-1">
        <div className={`w-3 h-3 rounded-full ${column.color}`} />
        <h3 className="font-semibold text-zinc-300">{column.label}</h3>
        <span className="ml-auto text-xs text-zinc-500 bg-zinc-900 px-2 py-1 rounded">
          {jobs.length}
        </span>
      </div>
      <div className="flex-1 bg-zinc-900/30 rounded-2xl p-2 border border-zinc-800/50 overflow-y-auto space-y-3 custom-scrollbar">
        {jobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            isSelected={selectedJobId === job.id}
            onSelectJob={onSelectJob}
          />
        ))}
      </div>
    </div>
  );
};

export default JobColumn;
