






import React, { useState } from 'react';







import { Job, JobStatus, UserProfile } from '../types';







import AutoApplyWizard from './AutoApplyWizard';







import JobColumn from './job-tracker/JobColumn';







import JobDetailPanel from './job-tracker/JobDetailPanel';















interface JobTrackerProps {







  jobs: Job[];







  onUpdateStatus: (jobId: string, status: JobStatus) => void;







  onDeleteJob: (jobId: string) => void;







  onUpdateJobData: (job: Job) => void;







  userProfile: UserProfile;







}















const JobTracker: React.FC<JobTrackerProps> = ({ jobs, onUpdateStatus, onDeleteJob, onUpdateJobData, userProfile }) => {







  const [selectedJob, setSelectedJob] = useState<Job | null>(null);







  const [showAutoApply, setShowAutoApply] = useState(false);















  const columns = [







    { id: JobStatus.DISCOVERED, label: 'Inbox / Triage', color: 'bg-zinc-500' },







    { id: JobStatus.READY_TO_APPLY, label: 'Ready to Apply', color: 'bg-blue-500' },







    { id: JobStatus.APPLIED, label: 'Applied', color: 'bg-purple-500' },







    { id: JobStatus.INTERVIEW, label: 'Interviewing', color: 'bg-orange-500' },







    { id: JobStatus.OFFER, label: 'Offers', color: 'bg-green-500' },







  ];















  const handleSelectJob = (job: Job) => {







    setSelectedJob(job);







  };















  const handleAutoApplyComplete = (sessionData: Job['autoApply']) => {







    if (!selectedJob) return;















    const updatedJob = { ...selectedJob, status: JobStatus.APPLIED, autoApply: sessionData };















    onUpdateJobData(updatedJob);







    onUpdateStatus(selectedJob.id, JobStatus.APPLIED);







    setSelectedJob(updatedJob);







    setShowAutoApply(false);







  };















  return (







    <div className="h-full flex bg-background overflow-hidden">







      <div className="flex-1 p-6 overflow-x-auto">







        <div className="flex gap-6 h-full min-w-max">







          {columns.map(col => (







            <JobColumn







              key={col.id}







              column={col}







              jobs={(jobs || []).filter(j => j.status === col.id)}







              selectedJobId={selectedJob?.id || null}







              onSelectJob={handleSelectJob}







            />







          ))}







        </div>







      </div>















      {selectedJob && (







        <JobDetailPanel







          job={selectedJob}







          userProfile={userProfile}







          onClose={() => setSelectedJob(null)}







          onUpdateJobData={onUpdateJobData}







          onJobUpdate={setSelectedJob}







        />







      )}















      {showAutoApply && selectedJob && (







        <AutoApplyWizard







          job={selectedJob}







          profile={userProfile}







          onClose={() => setShowAutoApply(false)}







          onComplete={handleAutoApplyComplete}







        />







      )}







    </div>







  );







};















export default JobTracker;




















