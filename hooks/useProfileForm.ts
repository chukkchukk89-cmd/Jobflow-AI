import { useState, useEffect } from 'react';
import { UserProfile, SearchAgent } from '../types';

export const useProfileForm = (profile: UserProfile) => {
  const [formData, setFormData] = useState<UserProfile>(profile);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      screeningPreferences: {
        ...prev.screeningPreferences,
        salary: {
          ...prev.screeningPreferences.salary,
          [name]: value,
        },
      },
    }));
  };

  const handleLogisticsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      screeningPreferences: {
        ...prev.screeningPreferences,
        logistics: {
          ...prev.screeningPreferences.logistics,
          [name]: value,
        },
      },
    }));
  };

  const handleDemographicsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      screeningPreferences: {
        ...prev.screeningPreferences,
        demographics: {
          ...prev.screeningPreferences.demographics,
          [name]: value,
        },
      },
    }));
  };

  const handleSkillsChange = (skills: string[]) => {
    setFormData(prev => ({ ...prev, skills }));
  };

  const handleVerificationChange = (key: keyof UserProfile['verificationConfig'], value: any) => {
      setFormData(prev => ({ ...prev, verificationConfig: { ...prev.verificationConfig, [key]: value } }));
  };

  const addAgent = () => {
    const newAgent: SearchAgent = {
      id: crypto.randomUUID(),
      role: 'Software Engineer',
      location: 'Remote',
      remote: true,
      frequency: 'daily',
      isActive: true,
      vibe: [],
      field: [],
      salary: ''
    };
    setFormData(prev => ({ ...prev, searchAgents: [...(prev.searchAgents || []), newAgent] }));
  };

  const removeAgent = (id: string) => {
    setFormData(prev => ({ ...prev, searchAgents: prev.searchAgents.filter(a => a.id !== id) }));
  };

  const updateAgent = (id: string, updates: Partial<SearchAgent>) => {
    setFormData(prev => ({ ...prev, searchAgents: prev.searchAgents.map(a => a.id === id ? { ...a, ...updates } : a) }));
  };

  const handleConfirmUpdate = (dataToApply: Partial<UserProfile>) => {
    setFormData(prev => {
      // 1. Merge Skills (Additive + Deduplicated)
      const newSkills = dataToApply.skills || [];
      const existingSkills = prev.skills || [];
      const mergedSkills = Array.from(new Set([...existingSkills, ...newSkills]));

      // 2. Merge Experience Blocks (Additive + Deduplicated by Role & Company)
      const newExperience = dataToApply.experienceBlocks || [];
      const existingExperience = prev.experienceBlocks || [];
      // Filter out new blocks that effectively duplicate existing ones
      const uniqueNewExperience = newExperience.filter(newBlock => 
        !existingExperience.some(existing => 
          existing.role.toLowerCase() === newBlock.role.toLowerCase() && 
          existing.company.toLowerCase() === newBlock.company.toLowerCase() &&
          existing.period === newBlock.period
        )
      );
      const mergedExperience = [...existingExperience, ...uniqueNewExperience];

      // 3. Merge Education Blocks (Additive + Deduplicated by Institution & Degree)
      const newEducation = dataToApply.educationBlocks || [];
      const existingEducation = prev.educationBlocks || [];
      const uniqueNewEducation = newEducation.filter(newBlock => 
        !existingEducation.some(existing => 
          existing.institution.toLowerCase() === newBlock.institution.toLowerCase() && 
          existing.degree.toLowerCase() === newBlock.degree.toLowerCase()
        )
      );
      const mergedEducation = [...existingEducation, ...uniqueNewEducation];

      // 4. Merge Certifications (Additive + Deduplicated by Name)
      const newCerts = dataToApply.certifications || [];
      const existingCerts = prev.certifications || [];
      const uniqueNewCerts = newCerts.filter(newBlock => 
        !existingCerts.some(existing => 
          existing.name.toLowerCase() === newBlock.name.toLowerCase()
        )
      );
      const mergedCerts = [...existingCerts, ...uniqueNewCerts];

      // 5. Merge Projects (Additive + Deduplicated by Name)
      const newProjects = dataToApply.projects || [];
      const existingProjects = prev.projects || [];
      const uniqueNewProjects = newProjects.filter(newBlock => 
        !existingProjects.some(existing => 
          existing.name.toLowerCase() === newBlock.name.toLowerCase()
        )
      );
      const mergedProjects = [...existingProjects, ...uniqueNewProjects];

      // 6. Merge References (Additive + Deduplicated by Name)
      const newReferences = dataToApply.references || [];
      const existingReferences = prev.references || [];
      const uniqueNewReferences = newReferences.filter(newBlock => 
        !existingReferences.some(existing => 
          existing.name.toLowerCase() === newBlock.name.toLowerCase()
        )
      );
      const mergedReferences = [...existingReferences, ...uniqueNewReferences];

      return {
        ...prev,
        ...dataToApply, // Overwrite scalars (Name, Email, etc.)
        skills: mergedSkills,
        experienceBlocks: mergedExperience,
        educationBlocks: mergedEducation,
        certifications: mergedCerts,
        projects: mergedProjects,
        references: mergedReferences,
      };
    });
  };

  return {
    formData,
    setFormData,
    handleChange,
    handleSalaryChange,
    handleLogisticsChange,
    handleDemographicsChange,
    handleSkillsChange,
    handleVerificationChange,
    addAgent,
    removeAgent,
    updateAgent,
    handleConfirmUpdate,
  };
};
