
import React from 'react';
import { UserProfile } from '../../types';

interface AutofillTabProps {
  formData: UserProfile;
  handleSalaryChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleLogisticsChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const AutofillTab: React.FC<AutofillTabProps> = ({ formData, handleSalaryChange, handleLogisticsChange }) => {
  return (
    <div className="bg-surface border border-zinc-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Screening & Auto-Fill Preferences</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="desired" value={formData.screeningPreferences.salary.desired} onChange={handleSalaryChange} placeholder="Desired Salary" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3" />
            <select name="strategy" value={formData.screeningPreferences.salary.strategy} onChange={handleSalaryChange} className="bg-zinc-900 border border-zinc-700 rounded-lg p-3">
                <option value="market_aligned">Market Aligned</option>
                <option value="aggressive">Aggressive</option>
                <option value="fixed">Fixed</option>
            </select>
            <input name="workAuthorization" value={formData.screeningPreferences.logistics.workAuthorization} onChange={handleLogisticsChange} placeholder="Work Authorization" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3" />
            <select name="relocation" value={formData.screeningPreferences.logistics.relocation} onChange={handleLogisticsChange} className="bg-zinc-900 border border-zinc-700 rounded-lg p-3">
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Negotiable">Negotiable</option>
            </select>
        </div>
    </div>
  );
};

export default AutofillTab;
