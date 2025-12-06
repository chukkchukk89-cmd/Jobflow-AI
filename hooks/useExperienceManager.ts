import { useState } from 'react';
import { ExperienceBlock, UserProfile } from '../types';
import { generateAchievements } from '../services/geminiService';

declare const genAI: any; // Assuming genAI is available globally

export const useExperienceManager = (
  setFormData: React.Dispatch<React.SetStateAction<UserProfile>>
) => {
  const [isGeneratingAchievements, setIsGeneratingAchievements] = useState<string | null>(null);

  const addExperienceBlock = () => {
    const newBlock: ExperienceBlock = {
      id: crypto.randomUUID(),
      role: 'Role Title',
      company: 'Company Name',
      location: 'City, State',
      period: '202X - Present',
      summary: 'Brief overview of the company and your core mission in this role.',
      responsibilities: '• Daily duty 1\n• Daily duty 2',
      content: `• Achievement 1
• Achievement 2`,
      tags: [],
    };
    setFormData(prev => ({
      ...prev,
      experienceBlocks: [...(prev.experienceBlocks || []), newBlock],
    }));
  };

  const removeBlock = (id: string) => {
    setFormData(prev => ({
      ...prev,
      experienceBlocks: prev.experienceBlocks.filter(b => b.id !== id),
    }));
  };

  const updateBlock = (id: string, updates: Partial<ExperienceBlock>) => {
    setFormData(prev => ({
      ...prev,
      experienceBlocks: prev.experienceBlocks.map(b =>
        b.id === id ? { ...b, ...updates } : b
      ),
    }));
  };

  const handleGenerateAchievements = async (blockId: string, role: string, company: string, responsibilities?: string, summary?: string) => {
    setIsGeneratingAchievements(blockId);
    try {
      const achievements = await generateAchievements(role, company, responsibilities, summary);
      updateBlock(blockId, { content: achievements });
    } catch (error) {
      console.error('Failed to generate achievements:', error);
    } finally {
      setIsGeneratingAchievements(null);
    }
  };

  const handleEnhanceAchievements = async (blockId: string, currentText: string) => {
    if (!currentText.trim()) return;

    setIsGeneratingAchievements(blockId);
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const prompt = `You are a professional resume writer. The user has written some achievements/bullet points. Your task is to:
1. Fix any spelling or grammar errors
2. Improve the phrasing and clarity
3. Keep the original meaning and accomplishments intact
4. Maintain the bullet point format

Here is the text to enhance:
${currentText}

Return ONLY the enhanced text with bullet points, no other explanation.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const enhancedText = response.text();
      updateBlock(blockId, { content: enhancedText });
    } catch (error) {
      console.error('Failed to enhance achievements:', error);
    } finally {
      setIsGeneratingAchievements(null);
    }
  };

  return {
    isGeneratingAchievements,
    addExperienceBlock,
    removeBlock,
    updateBlock,
    handleGenerateAchievements,
    handleEnhanceAchievements,
  };
};
