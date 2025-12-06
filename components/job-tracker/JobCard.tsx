
import React from 'react';
import { Job } from '../../types';

interface JobCardProps {
  job: Job;
  isSelected: boolean;
  onSelectJob: (job: Job) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, isSelected, onSelectJob }) => {
  return (
    <div
      onClick={() => onSelectJob(job)}
      className={`p-4 rounded-xl border transition-all cursor-pointer hover:shadow-lg group relative ${
        isSelected ? 'bg-zinc-800 border-primary/50' : 'bg-surface border-zinc-800 hover:border-zinc-600'
      }`}
    >
      <h4 className="font-medium text-white mb-1 leading-tight">{job.title}</h4>
      <p className="text-sm text-zinc-400">{job.company}</p>
    </div>
  );
};

export default JobCard;
