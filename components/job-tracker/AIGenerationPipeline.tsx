
import React from 'react';
import { Cpu, RefreshCw, CheckCircle } from 'lucide-react';
import { GenerationStatus } from '../../types';

interface AIGenerationPipelineProps {
  generationStatus: GenerationStatus;
  generationLog: string[];
  handleGeneratePackage: () => void;
}

const AIGenerationPipeline: React.FC<AIGenerationPipelineProps> = ({
  generationStatus,
  generationLog,
  handleGeneratePackage,
}) => {
  const isProcessing = generationStatus !== 'idle' && generationStatus !== 'complete' && generationStatus !== 'review_required' && generationStatus !== 'failed';

  const getProgressWidth = () => {
    switch (generationStatus) {
      case 'retrieving': return '10%';
      case 'assembling': return '30%';
      case 'verifying': return '60%';
      case 'fixing': return '80%';
      case 'complete':
      case 'review_required':
      case 'failed':
        return '100%';
      default:
        return '0%';
    }
  };

  return (
    <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-primary" /> AI Generation Pipeline
        </h3>
        <button
          onClick={handleGeneratePackage}
          disabled={isProcessing}
          className="text-xs bg-primary hover:bg-primary/90 text-white px-3 py-1.5 rounded-md font-bold flex items-center gap-2 disabled:bg-zinc-700 disabled:text-zinc-500"
        >
          <RefreshCw className={`w-3 h-3 ${isProcessing ? 'animate-spin' : ''}`} />
          Regenerate
        </button>
      </div>

      {generationStatus !== 'idle' ? (
        <div className="space-y-3">
          <div className="w-full bg-zinc-800 rounded-full h-2.5">
            <div
              className="bg-primary h-2.5 rounded-full transition-all"
              style={{ width: getProgressWidth() }}
            ></div>
          </div>
          <div className="h-24 bg-black/50 rounded-lg p-2 text-xs font-mono text-green-400 overflow-y-auto custom-scrollbar">
            {generationLog.map((log, i) => (
              <div key={i}>{`> ${log}`}</div>
            ))}
          </div>
          {generationStatus === 'review_required' && (
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-xs text-yellow-300">
              Please review the highlighted items below and approve the final version.
            </div>
          )}
          {generationStatus === 'complete' && (
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-xs text-green-300 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Generation complete. You can now save this version.
            </div>
          )}
           {generationStatus === 'failed' && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-xs text-red-300">
              Generation failed. Check the logs for more details.
            </div>
          )}
        </div>
      ) : (
        <div className="text-center text-zinc-500 text-sm py-4">
          Click "Regenerate" to build an AI-tailored resume for this job.
        </div>
      )}
    </div>
  );
};

export default AIGenerationPipeline;
