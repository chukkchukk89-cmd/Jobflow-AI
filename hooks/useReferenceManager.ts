import { Reference, UserProfile } from '../types';

export const useReferenceManager = (
  setFormData: React.Dispatch<React.SetStateAction<UserProfile>>
) => {
  const addReference = () => {
    const newReference: Reference = {
      id: crypto.randomUUID(),
      name: 'Reference Name',
      title: 'Title',
      company: 'Company',
      relationship: 'Former Manager',
      active: false,
    };
    setFormData(prev => ({
      ...prev,
      references: [...(prev.references || []), newReference],
    }));
  };

  const removeReference = (id: string) => {
    setFormData(prev => ({
      ...prev,
      references: prev.references?.filter(r => r.id !== id),
    }));
  };

  const updateReference = (id: string, updates: Partial<Reference>) => {
    setFormData(prev => ({
      ...prev,
      references: prev.references?.map(r =>
        r.id === id ? { ...r, ...updates } : r
      ),
    }));
  };

  return {
    addReference,
    removeReference,
    updateReference,
  };
};