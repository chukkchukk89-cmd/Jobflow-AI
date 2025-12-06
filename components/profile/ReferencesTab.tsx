import React from 'react';
import { UserProfile, Reference } from '../../types';
import { Plus, Trash2, UserCheck, Building, Mail, Phone, Users } from 'lucide-react'; // NEW: Added Users for EmptyState
import EmptyState from '../../components/EmptyState'; // NEW

interface ReferencesTabProps {
  formData: UserProfile;
  updateReference: (id: string, updates: Partial<Reference>) => void;
  removeReference: (id: string) => void;
  addReference: () => void;
}

const ReferencesTab: React.FC<ReferencesTabProps> = ({ formData, updateReference, removeReference, addReference }) => {
  return (
    <div className="space-y-6">
      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
          <UserCheck className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-100/90">
            <strong className="block text-blue-300 mb-1">References On Demand</strong>
            Toggle "Active" to include a reference in your data export. Most modern resumes state "References available upon request," but having them ready for auto-fill forms is crucial.
          </div>
       </div>

      {formData.references && formData.references.length > 0 ? (
        (formData.references || []).map(ref => (
          <div key={ref.id} className={`bg-surface border rounded-2xl p-5 relative group transition-all hover:border-zinc-600 ${ref.active ? 'border-green-500/30' : 'border-zinc-800 opacity-80 hover:opacity-100'}`}>
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer mr-2">
                  <span className="text-xs text-zinc-500 font-medium uppercase">{ref.active ? 'Active' : 'Inactive'}</span>
                  <input 
                      type="checkbox" 
                      checked={ref.active} 
                      onChange={(e) => updateReference(ref.id, { active: e.target.checked })}
                      className="toggle-checkbox hidden" 
                  />
                  <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${ref.active ? 'bg-green-500' : 'bg-zinc-700'}`}>
                      <div className={`w-3 h-3 bg-white rounded-full shadow-md transform transition-transform ${ref.active ? 'translate-x-4' : ''}`} />
                  </div>
              </label>
              <button onClick={() => removeReference(ref.id)} className="p-2 text-zinc-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pr-32">
              <div className="space-y-4">
                <input
                  value={ref.name}
                  onChange={e => updateReference(ref.id, { name: e.target.value })}
                  placeholder="Reference Name"
                  className="bg-transparent text-lg font-semibold text-white placeholder-zinc-500 border-none focus:ring-0 p-0 w-full"
                />
                
                <div className="flex gap-2">
                  <input
                    value={ref.title}
                    onChange={e => updateReference(ref.id, { title: e.target.value })}
                    placeholder="Job Title"
                    className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                  <div className="relative w-full">
                    <Building className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                    <input
                      value={ref.company}
                      onChange={e => updateReference(ref.id, { company: e.target.value })}
                      placeholder="Company"
                      className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                </div>
                
                <input
                    value={ref.relationship}
                    onChange={e => updateReference(ref.id, { relationship: e.target.value })}
                    placeholder="Relationship (e.g. Former Manager)"
                    className="bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>

              <div className="space-y-4">
                <div className="relative w-full">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                    <input
                      value={ref.email || ''}
                      onChange={e => updateReference(ref.id, { email: e.target.value })}
                      placeholder="Email Address"
                      className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                  <div className="relative w-full">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
                    <input
                      value={ref.phone || ''}
                      onChange={e => updateReference(ref.id, { phone: e.target.value })}
                      placeholder="Phone Number"
                      className="bg-zinc-900/50 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 text-sm w-full focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    />
                  </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <EmptyState 
          title="Keep Your Network Close!" 
          description="While most resumes say 'References available upon request,' having them ready can speed up applications. Add contacts you'd like to use as references for auto-fill forms."
          illustration={<Users className="w-12 h-12 text-zinc-500" />}
        />
      )}
      <button onClick={addReference} className="w-full border-2 border-dashed border-zinc-800 hover:border-zinc-700 text-zinc-500 hover:text-zinc-400 rounded-xl p-4 flex items-center justify-center gap-2 transition-all group">
        <div className="p-2 bg-zinc-800 rounded-full group-hover:scale-110 transition-transform">
          <Plus className="w-5 h-5" />
        </div>
        <span className="font-medium">Add Reference</span>
      </button>
    </div>
  );
};

export default ReferencesTab;