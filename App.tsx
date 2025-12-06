
import React, { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import Sidebar from './components/Sidebar';
import AutoPilot from './components/AutoPilot';
import JobTracker from './components/JobTracker';
import Profile from './components/Profile';
import InsightsEngine from './components/InsightsEngine';
import { View, Job, UserProfile, JobStatus } from './types';
import { trainOnJobSuccess, processProfileKnowledge } from './services/geminiService';
import { db } from './services/db';

const DEFAULT_PROFILE: UserProfile = {
  name: "Alex Chen",
  title: "Senior Frontend Engineer",
  industry: "Technology / SaaS",
  email: "alex.chen@example.com",
  phone: "(555) 123-4567",
  location: "San Francisco, CA",
  linkedin: "linkedin.com/in/alexc",
  skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "GraphQL", "AWS", "Next.js", "Performance Optimization"],
  experienceBlocks: [
      {
          id: '1',
          role: 'Senior Frontend Engineer',
          company: 'TechCorp',
          location: 'San Francisco, CA',
          period: '2021 - Present',
          summary: 'TechCorp is a leading provider of cloud-based analytics solutions. My role focuses on modernizing the frontend architecture to improve scalability and developer velocity.',
          responsibilities: '• Lead a squad of 5 engineers\n• Conduct code reviews and technical planning\n• Maintain CI/CD pipelines for frontend apps',
          content: '• Led the migration of a legacy monolith to a micro-frontend architecture using React and Webpack Module Federation, improving deployment speed by 40%.\n• Mentored 3 junior developers and established code quality standards.\n• Optimized core web vitals resulting in a 25% increase in conversion rate.',
          tags: ['Leadership', 'Architecture', 'React']
      },
  ],
  educationBlocks: [ // NEW
    {
      id: 'edu-1',
      institution: 'University of California, Berkeley',
      degree: 'M.S.',
      fieldOfStudy: 'Computer Science',
      period: '2019 - 2021',
      location: 'Berkeley, CA',
      gpa: '3.9/4.0',
      notes: 'Focused on AI and Distributed Systems.'
    },
    {
      id: 'edu-2',
      institution: 'California Institute of Technology',
      degree: 'B.S.',
      fieldOfStudy: 'Computer Science',
      period: '2015 - 2019',
      location: 'Pasadena, CA',
      notes: 'Graduated Summa Cum Laude.'
    }
  ],
  certifications: [ // NEW
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect - Associate',
      issuingOrganization: 'Amazon Web Services',
      issueDate: '2022-03-15',
      expirationDate: '2025-03-15',
      credentialID: 'ABCDEFGHIJ',
      credentialURL: 'https://www.credly.com/badges/abc'
    }
  ],
  projects: [], // NEW
  references: [], // NEW
  knowledgeVault: [
      {
          id: '1',
          sourceRole: 'TechCorp',
          originalText: 'I made the site faster by migrating to micro-frontends.',
          enhancedText: 'Architected and executed a strategic migration from monolith to micro-frontends, reducing deployment lead time by 40% and enhancing system scalability.',
          category: 'Technical',
          metrics: ['40% faster deployment'],
          tags: ['Micro-frontends', 'Architecture'],
          impactScore: 95
      },
  ],
  searchAgents: [
    {
        id: '1',
        name: 'Remote Frontend',
        role: 'Frontend Engineer',
        location: 'United States',
        remote: true,
        frequency: 'daily',
        isActive: true
    },
  ],
  screeningPreferences: {
    salary: {
      desired: "160,000",
      currency: "USD",
      strategy: "market_aligned",
    },
    logistics: {
      workAuthorization: "Authorized",
      relocation: "Negotiable",
      noticePeriod: "2 weeks",
    },
    demographics: {
      disabilities: "Decline",
      veteranStatus: "No",
      gender: "Decline",
      ethnicity: "Decline",
    },
  },
  adaptiveLearning: {
      patterns: [],
      evolvedArchetype: "Frontend Engineer",
      successRate: 0,
      lastTrained: 0
  },
  verificationConfig: {
      strictness: 'LENIENT',
      requireActionVerb: true
  }
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.AUTOPILOT);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);

  // --- Data Migration and Live Queries ---
  useEffect(() => {
    const migrateData = async () => {
      const migrationFlag = localStorage.getItem('jobflow_migrated_v1');
      if (migrationFlag) return;

      console.log("Performing one-time data migration from localStorage to IndexedDB...");

      // Migrate Profile
      const savedProfile = localStorage.getItem('userProfile');
      let profileToSave = DEFAULT_PROFILE;
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        profileToSave = { 
          ...DEFAULT_PROFILE, 
          ...parsed, 
          educationBlocks: parsed.educationBlocks || [], 
          certifications: parsed.certifications || [],
          projects: parsed.projects || [], // NEW
          references: parsed.references || [], // NEW
          verificationConfig: parsed.verificationConfig || DEFAULT_PROFILE.verificationConfig 
        };
      }
      // Add a static ID for the single profile record
      await db.profile.put({ ...profileToSave, id: 1 });
      
      // Migrate Jobs
      const savedJobs = localStorage.getItem('jobData');
      if (savedJobs) {
        const jobsToSave: Job[] = JSON.parse(savedJobs);
        await db.applicationLogs.bulkPut(jobsToSave);
      }

      localStorage.setItem('jobflow_migrated_v1', 'true');
      console.log("Migration complete.");
      // Clean up old localStorage items
      localStorage.removeItem('userProfile');
      localStorage.removeItem('jobData');
    };

    migrateData();
  }, []);

  // Live query for jobs from the database
  const jobs = useLiveQuery(() => db.applicationLogs.toArray(), []);

  // Load profile from database
  useEffect(() => {
    db.profile.get(1).then(profileFromDb => {
      if (profileFromDb) {
        // Defensively merge the loaded profile with the default to ensure all properties exist
        const completeProfile: UserProfile = {
          ...DEFAULT_PROFILE,
          ...profileFromDb,
          educationBlocks: profileFromDb.educationBlocks ?? DEFAULT_PROFILE.educationBlocks,
          certifications: profileFromDb.certifications ?? DEFAULT_PROFILE.certifications,
          projects: profileFromDb.projects ?? DEFAULT_PROFILE.projects, // NEW
          references: profileFromDb.references ?? DEFAULT_PROFILE.references, // NEW
          searchAgents: profileFromDb.searchAgents ?? DEFAULT_PROFILE.searchAgents,
          experienceBlocks: profileFromDb.experienceBlocks ?? DEFAULT_PROFILE.experienceBlocks,
          knowledgeVault: profileFromDb.knowledgeVault ?? DEFAULT_PROFILE.knowledgeVault,
          screeningPreferences: {
            salary: {
              ...DEFAULT_PROFILE.screeningPreferences.salary,
              ...(profileFromDb.screeningPreferences?.salary || {})
            },
            logistics: {
              ...DEFAULT_PROFILE.screeningPreferences.logistics,
              ...(profileFromDb.screeningPreferences?.logistics || {})
            },
            demographics: {
              ...DEFAULT_PROFILE.screeningPreferences.demographics,
              ...(profileFromDb.screeningPreferences?.demographics || {})
            },
            website: profileFromDb.screeningPreferences?.website || DEFAULT_PROFILE.screeningPreferences.website,
            github: profileFromDb.screeningPreferences?.github || DEFAULT_PROFILE.screeningPreferences.github,
          },
          adaptiveLearning: {
            ...DEFAULT_PROFILE.adaptiveLearning,
            ...(profileFromDb.adaptiveLearning || {})
          },
          verificationConfig: {
            ...DEFAULT_PROFILE.verificationConfig,
            ...(profileFromDb.verificationConfig || {})
          },
        };

        setUserProfile(completeProfile);
        
        // Trigger background knowledge processing
        processProfileKnowledge(completeProfile).then(updated => {
          if (JSON.stringify(updated) !== JSON.stringify(completeProfile)) {
            console.log("Profile knowledge processed in background.");
            handleSaveProfile(updated);
          }
        });
      } else {
        // If no profile, save the default one
        handleSaveProfile(DEFAULT_PROFILE);
      }
    });
  }, []);

  const handleJobsFound = async (newJobs: Job[]) => {
    await db.applicationLogs.bulkAdd(newJobs);
  };

  const handleUpdateJobStatus = async (jobId: string, status: JobStatus) => {
    await db.applicationLogs.update(jobId, { status });

    // CONTINUAL LEARNING TRIGGER
    const job = await db.applicationLogs.get(jobId);
    if ((status === JobStatus.INTERVIEW || status === JobStatus.OFFER) && job?.applicationMaterials?.resume) {
        console.log(`Triggering Self-Training on successful job: ${job.company}`);
        try {
            const evolvedProfile = await trainOnJobSuccess(job, userProfile);
            await handleSaveProfile(evolvedProfile);
            console.log("Self-Training Complete. Profile Evolved.");
        } catch (e) {
            console.error("Self-training background task failed", e);
        }
    }
  };

  const handleUpdateJobData = async (updatedJob: Job) => {
      await db.applicationLogs.put(updatedJob);
  }

  const handleDeleteJob = async (jobId: string) => {
    await db.applicationLogs.delete(jobId);
  };

  const handleSaveProfile = async (profile: UserProfile) => {
    // Ensure the profile has the static ID before saving
    await db.profile.put({ ...profile, id: 1 });
    setUserProfile({ ...profile, id: 1 });
    
    // Trigger background knowledge processing
    processProfileKnowledge(profile).then(updated => {
         if (JSON.stringify(updated) !== JSON.stringify(profile)) {
            console.log("Saved profile knowledge processed in background.");
            // Recurse to save the updated profile
            handleSaveProfile(updated);
         }
    });
  };

  if (!jobs || !userProfile) {
    return <div>Loading...</div>; // Or a proper loading spinner
  }

  return (
    <div className="flex h-screen w-full bg-background text-white font-sans selection:bg-primary/30">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-1 h-full overflow-hidden relative">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
           <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
           <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 h-full">
            {currentView === View.AUTOPILOT && (
            <AutoPilot 
                userProfile={userProfile} 
                onJobsFound={handleJobsFound} 
                existingJobs={jobs || []}
            />
            )}
            
            {currentView === View.TRACKER && (
            <JobTracker 
                jobs={jobs || []} 
                onUpdateStatus={handleUpdateJobStatus}
                onDeleteJob={handleDeleteJob}
                onUpdateJobData={handleUpdateJobData}
                userProfile={userProfile}
            />
            )}

            {currentView === View.INSIGHTS && (
                <InsightsEngine
                    jobs={jobs || []}
                    profile={userProfile}
                />
            )}
            
            {currentView === View.PROFILE && (
            <Profile 
                profile={userProfile} 
                onSave={handleSaveProfile} 
            />
            )}
        </div>
      </main>
    </div>
  );
};

export default App;
