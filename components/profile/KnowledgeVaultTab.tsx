
import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../services/db';
import { extractFactsFromVaultItem } from '../../services/geminiService';
import { KnowledgeVaultItem } from '../../types';
import KnowledgeExtractor from './KnowledgeExtractor';
import KnowledgeVaultList from './KnowledgeVaultList';

const KnowledgeVaultTab: React.FC = () => {
  const [rawVaultText, setRawVaultText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);

  const knowledgeVaultItems = useLiveQuery(() => db.knowledgeVault.toArray(), []);

  const handleExtractKnowledge = async () => {
    if (!rawVaultText.trim()) return;
    setIsExtracting(true);
    try {
      const newVaultItem: KnowledgeVaultItem = {
        type: 'raw_text',
        rawText: rawVaultText,
        createdAt: new Date(),
        immutableFlag: true,
      };
      const newId = await db.knowledgeVault.add(newVaultItem);
      newVaultItem.id = newId;

      const facts = await extractFactsFromVaultItem(newVaultItem);
      
      if (facts.length > 0) {
        await db.factRecords.bulkAdd(facts);
      }
      
      setRawVaultText('');
    } catch (e) {
      console.error("Extraction failed", e);
    } finally {
      setIsExtracting(false);
    }
  };

  const removeKnowledgeVaultItem = async (id: number) => {
    await db.factRecords.where('vaultId').equals(id).delete();
    await db.knowledgeVault.delete(id);
  };

  return (
    <div className="space-y-8">
      <KnowledgeExtractor
        rawVaultText={rawVaultText}
        setRawVaultText={setRawVaultText}
        handleExtractKnowledge={handleExtractKnowledge}
        isExtracting={isExtracting}
      />
      <KnowledgeVaultList
        items={knowledgeVaultItems || []}
        onRemove={removeKnowledgeVaultItem}
      />
    </div>
  );
};

export default KnowledgeVaultTab;
