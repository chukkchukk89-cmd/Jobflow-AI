import React from 'react';
import { Info } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  illustration?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title, description, illustration }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-surface border border-zinc-800 rounded-xl">
      {illustration ? (
        <div className="mb-4 text-primary">
          {illustration}
        </div>
      ) : (
        <Info className="w-12 h-12 text-zinc-500 mb-4" />
      )}
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-zinc-400 max-w-md">{description}</p>
    </div>
  );
};

export default EmptyState;