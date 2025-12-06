import React, { useState } from 'react';
import { UserProfile, Certification } from '../../types';
import { Plus, Trash2, Award, Calendar, ExternalLink, Hash } from 'lucide-react';

interface CertificationsTabProps {
  formData: UserProfile;
  updateBlock: (id: string, updates: Partial<Certification>) => void;
  removeBlock: (id: string) => void;
  addCertificationBlock: () => void;
}

const CertificationsTab: React.FC<CertificationsTabProps> = ({ formData, updateBlock, removeBlock, addCertificationBlock }) => {
  return (
    <div className="space-y-6">
      {(formData.certifications || []).map(cert => (
        <div key={cert.id} className="bg-surface border border-zinc-800 rounded-2xl p-5 relative group transition-all hover:border-zinc-700">
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button onClick={() => removeBlock(cert.id)} className="p-2 text-zinc-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-12">
            <div className="space-y-4">
              <input
                value={cert.name}
                onChange={e => updateBlock(cert.id, { name: e.target.value })}
                placeholder="Certification Name (e.g., AWS Certified Solutions Architect)"
                className="bg-transparent text-lg font-semibold text-white placeholder-zinc-500 border-none focus:ring-0 p-0 w-full"
              />
              <input
                value={cert.issuingOrganization}
                onChange={e => updateBlock(cert.id, { issuingOrganization: e.target.value })}
                placeholder="Issuing Organization (e.g., Amazon Web Services)"
                className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
              <div className="flex gap-2">
                <div className="relative w-full">
                  <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                  <input
                    type="date"
                    value={cert.issueDate}
                    onChange={e => updateBlock(cert.id, { issueDate: e.target.value })}
                    placeholder="Issue Date"
                    className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <div className="relative w-full">
                  <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                  <input
                    type="date"
                    value={cert.expirationDate || ''}
                    onChange={e => updateBlock(cert.id, { expirationDate: e.target.value })}
                    placeholder="Expiration Date (Optional)"
                    className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative w-full">
                  <Hash className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                  <input
                      value={cert.credentialID || ''}
                      onChange={e => updateBlock(cert.id, { credentialID: e.target.value })}
                      placeholder="Credential ID (Optional)"
                      className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
              </div>
              <div className="relative w-full">
                  <ExternalLink className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                  <input
                      value={cert.credentialURL || ''}
                      onChange={e => updateBlock(cert.id, { credentialURL: e.target.value })}
                      placeholder="Credential URL (Optional)"
                      className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
              </div>
            </div>
          </div>
        </div>
      ))}
      <button onClick={addCertificationBlock} className="w-full border-2 border-dashed border-zinc-800 hover:border-zinc-700 text-zinc-500 hover:text-zinc-400 rounded-xl p-4 flex items-center justify-center gap-2 transition-all group">
        <div className="p-2 bg-zinc-800 rounded-full group-hover:scale-110 transition-transform">
          <Plus className="w-5 h-5" />
        </div>
        <span className="font-medium">Add Certification</span>
      </button>
    </div>
  );
};

export default CertificationsTab;