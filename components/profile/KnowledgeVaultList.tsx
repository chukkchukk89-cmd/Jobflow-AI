
import React from 'react';
import { KnowledgeVaultItem } from '../../types';
import { Box, Trash2 } from 'lucide-react';

interface KnowledgeVaultListProps {
  items: KnowledgeVaultItem[];
  onRemove: (id: number) => void;
}

const KnowledgeVaultList: React.FC<KnowledgeVaultListProps> = ({ items, onRemove }) => {
  return (
    <div>
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <Box className="w-5 h-5 text-zinc-400" /> Your Knowledge Vault{' '}
        <span className="text-zinc-500 text-sm font-normal">({items.length} snippets)</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-surface border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition-all group relative"
          >
            <button
              onClick={() => onRemove(item.id!)}
              className="absolute top-3 right-3 p-1.5 text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <p className="text-sm text-white leading-relaxed line-clamp-4">{item.rawText}</p>
            <div className="text-xs text-zinc-500 mt-4 font-mono">
              Added: {item.createdAt.toLocaleDateString()}
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && (
        <div className="text-center py-12 border border-dashed border-zinc-800 rounded-xl text-zinc-500">
          Your vault is empty. Paste your resume above to extract knowledge snippets.
        </div>
      )}
    </div>
  );
};

export default KnowledgeVaultList;
