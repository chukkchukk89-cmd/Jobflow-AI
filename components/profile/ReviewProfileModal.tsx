
import React from 'react';
import { UserProfile } from '../../types';
import { X, Check, AlertTriangle } from 'lucide-react';

interface ReviewProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (data: Partial<UserProfile>) => void;
  parsedData: Partial<UserProfile> | null;
}

const ReviewProfileModal: React.FC<ReviewProfileModalProps> = ({ isOpen, onClose, onConfirm, parsedData }) => {
  if (!isOpen || !parsedData) return null;

  const handleConfirm = () => {
    onConfirm(parsedData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-surface rounded-2xl border border-zinc-700 shadow-2xl flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-zinc-800">
          <h2 className="text-xl font-bold text-white">Review Extracted Information</h2>
          <p className="text-zinc-400">The AI has extracted the following information from your resume. Please review it before applying to your profile.</p>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
            {Object.entries(parsedData).map(([key, value]) => {
                if (!value || (Array.isArray(value) && value.length === 0)) return null;
                
                let displayValue: React.ReactNode;
                if (key === 'skills' && Array.isArray(value)) {
                    displayValue = <div className="flex flex-wrap gap-2">{value.map(v => <span key={v} className="bg-zinc-800 px-2 py-1 rounded text-sm">{v}</span>)}</div>;
                } else if (key === 'experienceBlocks' && Array.isArray(value)) {
                    displayValue = <div className="space-y-3">{value.map((exp, i) => (
                        <div key={i} className="p-3 bg-zinc-800/50 rounded-lg text-sm">
                            <p className="font-bold text-white">{exp.role} at {exp.company}</p>
                            {exp.summary && <p className="text-zinc-500 text-xs mt-1 italic">{exp.summary}</p>}
                            {exp.responsibilities && <div className="mt-2 pl-2 border-l-2 border-zinc-700"><p className="text-xs text-zinc-400 font-mono">Responsibilities</p><p className="text-zinc-400 whitespace-pre-wrap">{exp.responsibilities}</p></div>}
                            <div className="mt-2 pl-2 border-l-2 border-primary/50"><p className="text-xs text-primary font-mono">Achievements</p><p className="text-zinc-300 whitespace-pre-wrap">{exp.content}</p></div>
                        </div>
                    ))}</div>;
                } else if (key === 'educationBlocks' && Array.isArray(value)) {
                    displayValue = <div className="space-y-2">{value.map((edu, i) => (
                        <div key={i} className="p-3 bg-zinc-800/50 rounded-lg text-sm flex justify-between items-center">
                            <div>
                                <p className="font-bold text-white">{edu.institution}</p>
                                <p className="text-zinc-400">{edu.degree} in {edu.fieldOfStudy}</p>
                            </div>
                            <span className="text-xs bg-zinc-700 px-2 py-1 rounded text-zinc-300">{edu.period}</span>
                        </div>
                    ))}</div>;
                } else if (key === 'certifications' && Array.isArray(value)) {
                    displayValue = <div className="space-y-2">{value.map((cert, i) => (
                        <div key={i} className="p-3 bg-zinc-800/50 rounded-lg text-sm">
                            <p className="font-bold text-white">{cert.name}</p>
                            <p className="text-zinc-400 text-xs">{cert.issuingOrganization} • Issued: {cert.issueDate}</p>
                        </div>
                    ))}</div>;
                } else if (key === 'projects' && Array.isArray(value)) {
                    displayValue = <div className="space-y-2">{value.map((proj, i) => (
                        <div key={i} className="p-3 bg-zinc-800/50 rounded-lg text-sm">
                            <p className="font-bold text-white">{proj.name} <span className="text-zinc-500 font-normal">({proj.period})</span></p>
                            <p className="text-zinc-400 text-xs">{proj.role}</p>
                            <p className="text-zinc-300 text-xs mt-1">{proj.description}</p>
                        </div>
                    ))}</div>;
                } else if (key === 'references' && Array.isArray(value)) {
                    displayValue = <div className="space-y-2">{value.map((ref, i) => (
                        <div key={i} className="p-3 bg-zinc-800/50 rounded-lg text-sm">
                            <p className="font-bold text-white">{ref.name}</p>
                            <p className="text-zinc-400 text-xs">{ref.title} at {ref.company}</p>
                            <p className="text-zinc-500 text-xs italic">{ref.relationship}</p>
                        </div>
                    ))}</div>;
                } else if (typeof value === 'object') {
                    displayValue = <pre className="text-xs whitespace-pre-wrap">{JSON.stringify(value, null, 2)}</pre>;
                } else {
                    displayValue = <p className="text-zinc-300">{String(value)}</p>;
                }

                return (
                    <div key={key}>
                        <p className="text-sm font-bold text-zinc-500 uppercase">{key.replace(/([A-Z])/g, ' $1')}</p>
                        {displayValue}
                    </div>
                )
            })}
        </div>

        <div className="p-6 border-t border-zinc-800 bg-zinc-900/50 flex justify-end items-center gap-4">
            <div className="flex items-center gap-2 text-blue-400 text-sm mr-auto">
                <Check className="w-5 h-5" />
                <p>New items will be added to your profile. Existing items are preserved.</p>
            </div>
          <button onClick={onClose} className="px-6 py-2 rounded-lg font-bold text-zinc-300 hover:bg-zinc-800">
            Cancel
          </button>
          <button 
            onClick={handleConfirm}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2"
          >
            <Check className="w-5 h-5" />
            Merge and Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewProfileModal;
