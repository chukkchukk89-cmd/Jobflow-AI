import React from 'react';
import { Job, UserProfile, FormField } from '../../types';
import { Cpu, AlertTriangle, Check, Send, TrendingUp, Sparkles } from 'lucide-react';

interface AutoApplyWizardSimulationViewProps {
  job: Job;
  profile: UserProfile;
  stage: 'initializing' | 'analyzing' | 'filling' | 'review' | 'submitting' | 'success';
  formFields: FormField[];
  handleFieldChange: (id: string, newValue: string) => void;
  handleSubmit: () => void;
}

export const AutoApplyWizardSimulationView: React.FC<AutoApplyWizardSimulationViewProps> = ({
  job,
  profile,
  stage,
  formFields,
  handleFieldChange,
  handleSubmit,
}) => {
  return (
    <div className="flex-1 bg-white relative flex flex-col overflow-hidden">
      {stage === 'success' ? (
        <div className="flex-1 flex items-center justify-center bg-zinc-100 flex-col">
          <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-800 mb-2">Application Received</h2>
            <p className="text-zinc-600 mb-6">Thanks, {profile.name}! We've received your application for {job.title}.</p>
            <div className="p-4 bg-zinc-50 rounded border border-zinc-200 text-left">
              <div className="text-xs font-bold text-zinc-400 uppercase mb-2">Submission Receipt</div>
              <div className="text-sm text-zinc-800 font-mono">{crypto.randomUUID().split('-')[0].toUpperCase()}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-8 bg-zinc-50">
          <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8 border border-zinc-200 min-h-full">
            <div className="mb-8 border-b pb-4">
              <h1 className="text-2xl font-bold text-zinc-900">{job.title}</h1>
              <p className="text-zinc-500">{job.company}</p>
            </div>

            {stage === 'initializing' || stage === 'analyzing' ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-zinc-600 font-medium animate-pulse">Parsing Application Portal...</p>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Basic Info (Read Only) */}
                <div className="grid grid-cols-2 gap-4 opacity-50 pointer-events-none">
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">First Name</label>
                    <input type="text" value={profile.name.split(' ')[0]} readOnly className="w-full border rounded p-2 bg-zinc-50 text-zinc-700" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Last Name</label>
                    <input type="text" value={profile.name.split(' ')[1]} readOnly className="w-full border rounded p-2 bg-zinc-50 text-zinc-700" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Email</label>
                    <input type="text" value={profile.email} readOnly className="w-full border rounded p-2 bg-zinc-50 text-zinc-700" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase mb-1">Phone</label>
                    <input type="text" value={profile.phone} readOnly className="w-full border rounded p-2 bg-zinc-50 text-zinc-700" />
                  </div>
                </div>

                {/* AI Filled Fields */}
                <div className="border-t pt-6">
                  <h3 className="text-sm font-bold text-zinc-900 mb-4 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-600" />
                    AI Auto-Filled Questions
                  </h3>
                  <div className="space-y-5">
                    {formFields.map((field) => (
                      <div key={field.id} className={`relative transition-all ${stage === 'filling' ? 'opacity-50' : 'opacity-100'}`}>
                        <label className="block text-sm font-medium text-zinc-700 mb-1">{field.label}</label>
                        <div className="relative">
                          {field.strategyUsed && (
                            <div className="absolute -top-7 right-0 flex items-center gap-1 text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded border border-green-200 font-bold animate-pulse">
                              <TrendingUp className="w-3 h-3" />
                              {field.strategyUsed}
                            </div>
                          )}
                          <input
                            type="text"
                            value={field.value}
                            onChange={(e) => handleFieldChange(field.id, e.target.value)}
                            className={`w-full border rounded-lg p-3 text-sm focus:ring-2 outline-none transition-colors
                                ${field.confidence < 80 ? 'border-yellow-300 bg-yellow-50 focus:ring-yellow-500' : 'border-zinc-300 focus:ring-blue-500'}
                                ${field.strategyUsed ? 'border-green-300 bg-green-50/50' : ''}
                            `}
                          />
                          {field.confidence < 80 && (
                            <div className="absolute right-3 top-3 text-yellow-600" title="Low Confidence - Review Needed">
                              <AlertTriangle className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div className="flex justify-between items-start mt-1">
                          {field.confidence < 80 ? (
                            <p className="text-xs text-yellow-600">AI Confidence Low. Please review.</p>
                          ) : (
                            <div />
                          )}
                          {field.rationale && (
                            <p className="text-[10px] text-zinc-400 max-w-[70%] text-right italic flex items-center justify-end gap-1">
                              <Sparkles className="w-3 h-3 text-purple-400" />
                              {field.rationale}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {stage === 'review' && (
                  <div className="pt-6 border-t flex justify-end">
                    <button
                      onClick={handleSubmit}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg transform hover:-translate-y-0.5 transition-all"
                    >
                      Submit Application <Send className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {stage === 'submitting' && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur flex items-center justify-center z-10">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-xl font-bold text-zinc-800">Submitting...</h3>
          </div>
        </div>
      )}
    </div>
  );
};
