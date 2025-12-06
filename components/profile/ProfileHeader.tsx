
import React from 'react';
import { User } from 'lucide-react';

const ProfileHeader: React.FC = () => {
  return (
    <div className="flex items-center gap-4 mb-8 border-b border-zinc-800 pb-6">
      <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center shadow-xl border border-zinc-700">
        <User className="w-8 h-8 text-white" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-white">Configuration</h1>
        <p className="text-zinc-400">Manage your AI Profile and Search Agents.</p>
      </div>
    </div>
  );
};

export default ProfileHeader;
