
import React from 'react';
import { UserProfile } from '../../types';
import { Dna, BrainCircuit, Shield } from 'lucide-react';

interface AIEvolutionTabProps {
  formData: UserProfile;
  handleVerificationChange: (key: keyof UserProfile['verificationConfig'], value: any) => void;
}

const AIEvolutionTab: React.FC<AIEvolutionTabProps> = ({ formData, handleVerificationChange }) => {
  return (
    <div className="space-y-6">
        <div className="bg-surface border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Dna className="w-5 h-5 text-primary"/> Adaptive Learning</h3>
            <div className="text-sm text-zinc-400 space-y-2">
                <p>Evolved Archetype: <span className="font-bold text-white">{formData.adaptiveLearning?.evolvedArchetype || 'N/A'}</span></p>
                <p>Success Rate: <span className="font-bold text-white">{formData.adaptiveLearning?.successRate || 0}%</span></p>
                <p>Patterns Learned: <span className="font-bold text-white">{formData.adaptiveLearning?.patterns.length || 0}</span></p>
            </div>
        </div>
        <div className="bg-surface border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2"><Shield className="w-5 h-5 text-accent"/> Verification Engine</h3>
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-zinc-300">Strictness</label>
                    <select 
                        value={formData.verificationConfig.strictness} 
                        onChange={(e) => handleVerificationChange('strictness', e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-700 rounded-lg p-2 mt-1"
                    >
                        <option value="LENIENT">Lenient (Allows qualitative changes)</option>
                        <option value="STRICT">Strict (Rejects any deviation from facts)</option>
                    </select>
                </div>
                <div className="flex items-center gap-3">
                    <input 
                        type="checkbox" 
                        id="requireActionVerb"
                        checked={formData.verificationConfig.requireActionVerb}
                        onChange={(e) => handleVerificationChange('requireActionVerb', e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <label htmlFor="requireActionVerb" className="text-sm text-zinc-300">Require Action Verb</label>
                </div>
            </div>
        </div>
    </div>
  );
};

export default AIEvolutionTab;
