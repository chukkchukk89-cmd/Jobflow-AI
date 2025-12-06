
import React from 'react';
import { Save } from 'lucide-react';

interface SaveProfileButtonProps {
  onSave: () => void;
}

const SaveProfileButton: React.FC<SaveProfileButtonProps> = ({ onSave }) => {
  return (
    <div className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-50">
      <button
        onClick={onSave}
        className="bg-primary hover:bg-primary/90 text-white px-6 py-4 rounded-full font-bold flex items-center gap-2 shadow-2xl shadow-primary/30 transition-transform hover:scale-105"
      >
        <Save className="w-6 h-6" />
        Save Profile Changes
      </button>
    </div>
  );
};

export default SaveProfileButton;
