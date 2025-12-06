






import React, { useState } from 'react';







import { UserProfile, ProfileTab } from '../types';







import { useProfileForm } from '../hooks/useProfileForm';







import { useExperienceManager } from '../hooks/useExperienceManager';







import { useEducationManager } from '../hooks/useEducationManager';







import { useCertificationsManager } from '../hooks/useCertificationsManager';







import { useProjectManager } from '../hooks/useProjectManager'; // NEW







import { useReferenceManager } from '../hooks/useReferenceManager'; // NEW















import ProfileHeader from './profile/ProfileHeader';







import ProfileTabs from './profile/ProfileTabs';







import GeneralInfoTab from './profile/GeneralInfoTab';







import ExperienceTab from './profile/ExperienceTab';







import EducationTab from './profile/EducationTab';







import CertificationsTab from './profile/CertificationsTab';







import ProjectsTab from './profile/ProjectsTab'; // NEW







import ReferencesTab from './profile/ReferencesTab'; // NEW







import KnowledgeVaultTab from './profile/KnowledgeVaultTab';







import AutofillTab from './profile/AutofillTab';







import SearchAgentsTab from './profile/SearchAgentsTab';







import AIEvolutionTab from './profile/AIEvolutionTab';







import SaveProfileButton from './profile/SaveProfileButton';







import ProfileUploader from './profile/ProfileUploader';







import ReviewProfileModal from './profile/ReviewProfileModal';















interface ProfileProps {







  profile: UserProfile;







  onSave: (profile: UserProfile) => void;







}















const Profile: React.FC<ProfileProps> = ({ profile, onSave }) => {







  const [activeTab, setActiveTab] = useState<ProfileTab>('general');







  const [isParsing, setIsParsing] = useState(false);







  const [extractedData, setExtractedData] = useState<Partial<UserProfile> | null>(null);







  const [showReviewModal, setShowReviewModal] = useState(false);















  const {







    formData,







    setFormData,







    handleChange,







    handleSalaryChange,







    handleLogisticsChange,







    handleSkillsChange,







    handleVerificationChange,







    addAgent,







    removeAgent,







    updateAgent,







    handleConfirmUpdate,







  } = useProfileForm(profile);















  const {







    isGeneratingAchievements,







    addExperienceBlock,







    removeBlock,







    updateBlock,







    handleGenerateAchievements,







    handleEnhanceAchievements,







  } = useExperienceManager(setFormData);















  // Education Manager







  const {







    addEducationBlock,







    removeBlock: removeEducationBlock,







    updateBlock: updateEducationBlock,







  } = useEducationManager(setFormData);















  // Certifications Manager







  const {







    addCertificationBlock,







    removeBlock: removeCertificationBlock,







    updateBlock: updateCertificationBlock,







  } = useCertificationsManager(setFormData);















  // NEW: Project Manager







  const {







    addProject,







    removeProject,







    updateProject,







  } = useProjectManager(setFormData);















  // NEW: Reference Manager







  const {







    addReference,







    removeReference,







    updateReference,







  } = useReferenceManager(setFormData);















  const handleUploadComplete = (parsedData: Partial<UserProfile>) => {







    setExtractedData(parsedData);







    setShowReviewModal(true);







  };















  const renderActiveTab = () => {







    switch (activeTab) {







      case 'general':







        return <GeneralInfoTab formData={formData} handleChange={handleChange} onSkillsChange={handleSkillsChange} />;







      case 'experience':







        return (







          <ExperienceTab







            formData={formData}







            updateBlock={updateBlock}







            removeBlock={removeBlock}







            addExperienceBlock={addExperienceBlock}







            generateAchievements={handleGenerateAchievements}







            enhanceAchievements={handleEnhanceAchievements}







            isGeneratingAchievements={isGeneratingAchievements}







          />







        );







      case 'education':







        return (







          <EducationTab







            formData={formData}







            updateBlock={updateEducationBlock}







            removeBlock={removeEducationBlock}







            addEducationBlock={addEducationBlock}







          />







        );







      case 'certifications':







        return (







          <CertificationsTab







            formData={formData}







            updateBlock={updateCertificationBlock}







            removeBlock={removeCertificationBlock}







            addCertificationBlock={addCertificationBlock}







          />







        );







      // NEW: Projects Tab







      case 'projects':







        return (







          <ProjectsTab







            formData={formData}







            updateProject={updateProject}







            removeProject={removeProject}







            addProject={addProject}







          />







        );







      // NEW: References Tab







      case 'references':







        return (







          <ReferencesTab







            formData={formData}







            updateReference={updateReference}







            removeReference={removeReference}







            addReference={addReference}







          />







        );







      case 'vault':







        return <KnowledgeVaultTab />;







      case 'autofill':







        return <AutofillTab formData={formData} handleSalaryChange={handleSalaryChange} handleLogisticsChange={handleLogisticsChange} />;







      case 'agents':







        return <SearchAgentsTab formData={formData} updateAgent={updateAgent} removeAgent={removeAgent} addAgent={addAgent} />;







      case 'evolution':







        return <AIEvolutionTab formData={formData} handleVerificationChange={handleVerificationChange} />;







      default:







        return null;







    }







  };

  return (
    <div className="h-full overflow-y-auto p-6 lg:p-10 bg-background">
      <div className="max-w-6xl mx-auto">
        <ProfileHeader />

        <ProfileUploader
          onUploadComplete={handleUploadComplete}
          isParsing={isParsing}
          setIsParsing={setIsParsing}
        />

        <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {renderActiveTab()}

        <SaveProfileButton onSave={() => onSave(formData)} />

        <ReviewProfileModal
          isOpen={showReviewModal}
          onClose={() => setShowReviewModal(false)}
          onConfirm={handleConfirmUpdate}
          parsedData={extractedData}
        />
      </div>
    </div>
  );
};

export default Profile;






