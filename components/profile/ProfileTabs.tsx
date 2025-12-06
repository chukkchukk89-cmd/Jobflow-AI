
import React from 'react';
import { User, Layout, Database, FileCheck, Bot, Dna, GraduationCap, Award, FolderGit2, UserCheck } from 'lucide-react';
import { ProfileTab } from '../../types';

interface ProfileTabsProps {
  activeTab: ProfileTab;
  setActiveTab: (tab: ProfileTab) => void;
}

const TABS: { id: ProfileTab; label: string; icon: React.ElementType }[] = [
    { id: 'general', label: 'General Info', icon: User },
    { id: 'experience', label: 'Modular Resume', icon: Layout },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'certifications', label: 'Certifications', icon: Award },
    { id: 'projects', label: 'Projects', icon: FolderGit2 }, // New
    { id: 'references', label: 'References', icon: UserCheck }, // New
    { id: 'vault', label: 'Knowledge Vault', icon: Database },
    { id: 'autofill', label: 'Auto-Fill Settings', icon: FileCheck },
    { id: 'agents', label: 'Search Agents', icon: Bot },
    { id: 'evolution', label: 'AI Evolution', icon: Dna },
];

const ProfileTabs: React.FC<ProfileTabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${
            activeTab === id ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Icon className="w-4 h-4" />
          {label}
        </button>
      ))}
    </div>
  );
};

export default ProfileTabs;
