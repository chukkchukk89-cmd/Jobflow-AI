import { EducationBlock, UserProfile } from '../types';

export const useEducationManager = (
  setFormData: React.Dispatch<React.SetStateAction<UserProfile>>
) => {
  const addEducationBlock = () => {
    const newBlock: EducationBlock = {
      id: crypto.randomUUID(),
      institution: 'University Name',
      degree: 'Degree',
      fieldOfStudy: 'Field of Study',
      period: 'YYYY - YYYY',
      location: 'City, State',
      gpa: '',
      notes: '',
      tags: [],
    };
    setFormData(prev => ({
      ...prev,
      educationBlocks: [...(prev.educationBlocks || []), newBlock],
    }));
  };

  const removeBlock = (id: string) => {
    setFormData(prev => ({
      ...prev,
      educationBlocks: prev.educationBlocks?.filter(b => b.id !== id),
    }));
  };

  const updateBlock = (id: string, updates: Partial<EducationBlock>) => {
    setFormData(prev => ({
      ...prev,
      educationBlocks: prev.educationBlocks?.map(b =>
        b.id === id ? { ...b, ...updates } : b
      ),
    }));
  };

  return {
    addEducationBlock,
    removeBlock,
    updateBlock,
  };
};