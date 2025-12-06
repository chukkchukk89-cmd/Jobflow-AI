
import React from 'react';
import { Job } from '../../types';
import { ScanLine } from 'lucide-react';

interface JobDetailOverviewProps {
  job: Job;
}

const JobDetailOverview: React.FC<JobDetailOverviewProps> = ({ job }) => {
  // This is a placeholder for the "Deep Analysis" tab content.
  // The original file did not contain this UI, so we are creating a sensible default.
  return (
    <div className="space-y-6 text-zinc-300">
        <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <ScanLine className="w-5 h-5 text-primary" />
                Semantic Analysis
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="text-zinc-500 text-xs uppercase font-bold">Role Archetype</p>
                    <p>{job.semanticAnalysis?.roleArchetype || 'N/A'}</p>
                </div>
                <div>
                    <p className="text-zinc-500 text-xs uppercase font-bold">Culture & Tone</p>
                    <p>{job.semanticAnalysis?.cultureTone || 'N/A'}</p>
                </div>
            </div>
        </div>

        <div className="p-6 bg-zinc-900/50 rounded-xl border border-zinc-800">
            <h3 className="text-lg font-bold text-white mb-4">ATS Keywords</h3>
            <div className="space-y-2">
                <div>
                    <p className="text-green-400 font-bold">Required Keywords Found</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                        {job.atsAnalysis?.foundKeywords.map(k => <span key={k} className="bg-green-500/10 text-green-300 text-xs px-2 py-1 rounded-full">{k}</span>)}
                    </div>
                </div>
                 <div>
                    <p className="text-red-400 font-bold">Critical Keywords Missing</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                        {job.atsAnalysis?.missingKeywords.map(k => <span key={k} className="bg-red-500/10 text-red-300 text-xs px-2 py-1 rounded-full">{k}</span>)}
                    </div>
                </div>
            </div>
        </div>
        
        <div className="text-center text-zinc-600 italic py-4">
            Full deep analysis UI to be built out.
        </div>
    </div>
  );
};

export default JobDetailOverview;
