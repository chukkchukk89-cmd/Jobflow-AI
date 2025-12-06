
import React from 'react';
import { Database, Sparkles, Loader2 } from 'lucide-react';

interface KnowledgeExtractorProps {
  rawVaultText: string;
  setRawVaultText: (text: string) => void;
  handleExtractKnowledge: () => void;
  isExtracting: boolean;
}

const KnowledgeExtractor: React.FC<KnowledgeExtractorProps> = ({
  rawVaultText,
  setRawVaultText,
  handleExtractKnowledge,
  isExtracting,
}) => {
  return (
    <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-2xl p-6 border border-indigo-500/20">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-indigo-500/20 rounded-lg">
          <Database className="w-8 h-8 text-indigo-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2">Knowledge Extraction Engine</h3>
          <p className="text-indigo-200 text-sm mb-4">
            Paste your raw resume, extensive work history, or a "brain dump" of your career here. The AI will break it down into atomic, reusable "Knowledge Snippets" and "Facts" that can be dynamically reassembled for any job application.
          </p>
          <textarea
            value={rawVaultText}
            onChange={(e) => setRawVaultText(e.target.value)}
            className="w-full h-40 bg-zinc-950/50 border border-indigo-500/30 rounded-xl p-4 text-sm text-zinc-300 focus:outline-none focus:border-indigo-500 mb-4"
            placeholder="Paste your full resume or list of accomplishments here..."
          />
          <button
            onClick={handleExtractKnowledge}
            disabled={isExtracting || !rawVaultText.trim()}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/25 disabled:bg-zinc-700"
          >
            {isExtracting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            {isExtracting ? 'Extracting & Analyzing...' : 'Extract Knowledge'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeExtractor;
