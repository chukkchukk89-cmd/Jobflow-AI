
import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../types';
import { SKILL_SUGGESTIONS } from '../../lib/skills';
import { suggestSkills } from '../../services/geminiService'; // NEW
import { Sparkles, LoaderCircle, Plus } from 'lucide-react'; // NEW

interface GeneralInfoTabProps {
  formData: UserProfile;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSkillsChange: (skills: string[]) => void;
}

const GeneralInfoTab: React.FC<GeneralInfoTabProps> = ({ formData, handleChange, onSkillsChange }) => {
  const [skillsInput, setSkillsInput] = useState('');
  const [localSuggestions, setLocalSuggestions] = useState<string[]>([]); // Renamed to avoid conflict
  const [suggestedAISkills, setSuggestedAISkills] = useState<string[]>([]); // NEW
  const [isGeneratingAISkills, setIsGeneratingAISkills] = useState(false); // NEW

  useEffect(() => {
    setSkillsInput(formData.skills.join(', '));
  }, [formData.skills]);

  // Handle local suggestions (from lib/skills.ts)
  const handleSkillsBlur = () => {
    const newSkills = skillsInput.split(',').map(s => s.trim()).filter(s => s);
    onSkillsChange(newSkills);
    setTimeout(() => setLocalSuggestions([]), 100); // Hide local suggestions on blur
  };

  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSkillsInput(value);

    const currentSkillFragment = value.split(',').pop()?.trim().toLowerCase() || '';
    if (currentSkillFragment) {
      const filtered = SKILL_SUGGESTIONS.filter(s => 
        s.toLowerCase().startsWith(currentSkillFragment) &&
        !value.toLowerCase().includes(s.toLowerCase())
      ).slice(0, 5);
      setLocalSuggestions(filtered);
    } else {
      setLocalSuggestions([]);
    }
  };

  const handleLocalSuggestionClick = (suggestion: string) => { // Renamed
    const skillsArray = skillsInput.split(',').map(s => s.trim());
    skillsArray.pop(); // Remove the fragment being typed
    skillsArray.push(suggestion); // Add the complete suggestion
    setSkillsInput(skillsArray.join(', ') + ', ');
    setLocalSuggestions([]);
  };

  // NEW: AI Skill Suggestions
  const handleGenerateAISkills = async () => {
    setIsGeneratingAISkills(true);
    setSuggestedAISkills([]); // Clear previous suggestions
    try {
      const aiSuggestions = await suggestSkills(formData);
      // Filter out skills that are already in the main skills list
      const existingSkillsLower = new Set(formData.skills.map(s => s.toLowerCase()));
      const uniqueAISuggestions = aiSuggestions.filter(s => !existingSkillsLower.has(s.toLowerCase()));
      setSuggestedAISkills(uniqueAISuggestions);
    } catch (error) {
      console.error("Failed to generate AI skill suggestions:", error);
      setSuggestedAISkills([]);
    } finally {
      setIsGeneratingAISkills(false);
    }
  };

  const handleAddSuggestedSkill = (skill: string) => { // NEW
    const updatedSkills = [...formData.skills, skill];
    onSkillsChange(updatedSkills);
    setSuggestedAISkills(prev => prev.filter(s => s !== skill)); // Remove from suggestions
  };

  return (
    <div className="bg-surface border border-zinc-800 rounded-2xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3" />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3" />
            
            <input name="title" value={formData.title} onChange={handleChange} placeholder="Title / Profession" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3" />
            <input name="industry" value={formData.industry || ''} onChange={handleChange} placeholder="Industry (e.g. Technology, Finance)" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3" />

            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3" />
            <input name="location" value={formData.location} onChange={handleChange} placeholder="Location" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3" />
            
            <input name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="LinkedIn URL" className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 md:col-span-2" />

            <div className="md:col-span-2 relative">
                <label className="block text-sm font-medium text-zinc-400 mb-1 flex items-center justify-between">
                    Skills
                    <button 
                      onClick={handleGenerateAISkills} 
                      disabled={isGeneratingAISkills}
                      className="inline-flex items-center gap-1 text-xs text-primary-light hover:text-primary disabled:opacity-50 transition-colors"
                    >
                      {isGeneratingAISkills ? <LoaderCircle className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />} 
                      {isGeneratingAISkills ? 'Generating...' : 'Suggest with AI'}
                    </button>
                </label>
                <input 
                    value={skillsInput} 
                    onChange={handleSkillsChange}
                    onBlur={handleSkillsBlur}
                    placeholder="React, TypeScript, Node.js" 
                    className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 w-full" 
                    autoComplete="off"
                />
                {localSuggestions.length > 0 && ( // Renamed
                    <ul className="absolute z-10 w-full bg-zinc-800 border border-zinc-700 rounded-lg mt-1 shadow-lg">
                        {localSuggestions.map(s => ( // Renamed
                            <li 
                                key={s}
                                onMouseDown={() => handleLocalSuggestionClick(s)} // Use onMouseDown to prevent blur
                                className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-white"
                            >
                                {s}
                            </li>
                        ))}
                    </ul>
                )}
                <p className="text-xs text-zinc-500 mt-1">Separate skills with a comma. Changes are saved when you click out of this field.</p>
                
                {suggestedAISkills.length > 0 && ( // NEW: Display AI suggestions
                  <div className="mt-4 border-t border-zinc-800 pt-4">
                    <p className="text-sm font-medium text-zinc-400 mb-2">AI Suggestions:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedAISkills.map(skill => (
                        <button 
                          key={skill} 
                          onClick={() => handleAddSuggestedSkill(skill)}
                          className="px-3 py-1 bg-zinc-700 hover:bg-primary-light text-zinc-200 hover:text-white rounded-full text-xs flex items-center gap-1 transition-colors"
                        >
                          {skill} <Plus className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default GeneralInfoTab;