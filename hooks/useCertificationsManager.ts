import { Certification, UserProfile } from '../types';

export const useCertificationsManager = (
  setFormData: React.Dispatch<React.SetStateAction<UserProfile>>
) => {
  const addCertificationBlock = () => {
    const newBlock: Certification = {
      id: crypto.randomUUID(),
      name: 'Certification Name',
      issuingOrganization: 'Issuing Organization',
      issueDate: new Date().toISOString().slice(0, 10), // Default to today's date
      expirationDate: '',
      credentialID: '',
      credentialURL: '',
      tags: [],
    };
    setFormData(prev => ({
      ...prev,
      certifications: [...(prev.certifications || []), newBlock],
    }));
  };

  const removeBlock = (id: string) => {
    setFormData(prev => ({
      ...prev,
      certifications: prev.certifications?.filter(b => b.id !== id),
    }));
  };

  const updateBlock = (id: string, updates: Partial<Certification>) => {
    setFormData(prev => ({
      ...prev,
      certifications: prev.certifications?.map(b =>
        b.id === id ? { ...b, ...updates } : b
      ),
    }));
  };

  return {
    addCertificationBlock,
    removeBlock,
    updateBlock,
  };
};