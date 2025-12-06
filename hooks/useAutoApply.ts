import { useState, useEffect, useRef } from 'react';
import { Job, UserProfile, FormField } from '../types';
import { predictScreeningQuestions, generateFormResponses } from '../services/geminiService';

export const useAutoApply = (
  job: Job,
  profile: UserProfile,
  onComplete: (sessionData: Job['autoApply']) => void
) => {
  const [stage, setStage] = useState<'initializing' | 'analyzing' | 'filling' | 'review' | 'submitting' | 'success'>('initializing');
  const [logs, setLogs] = useState<string[]>([]);
  const [formFields, setFormFields] = useState<FormField[]>([]);
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `> ${msg}`]);
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    let mounted = true;

    const runSequence = async () => {
      // Stage 1: Connect
      await new Promise(r => setTimeout(r, 800));
      if (!mounted) return;
      addLog(`Connecting to ${job.company} Career Portal...`);
      setStage('initializing');

      await new Promise(r => setTimeout(r, 1200));
      if (!mounted) return;
      addLog(`Secure connection established.`);
      addLog(`Parsing DOM structure...`);
      setStage('analyzing');

      // Stage 2: Predict Questions
      try {
        addLog(`AI scanning for screening questions in Job Description...`);
        const questions = await predictScreeningQuestions(job.description);
        addLog(`Detected ${questions.length} potential screening questions.`);

        // Stage 3: Generate Answers with Strategy
        addLog(`Generating context-aware responses based on Profile & Strategy (${profile.screeningPreferences.salary.strategy})...`);
        const answers = await generateFormResponses(questions, profile, job);
        setFormFields(answers);

        const strategicAdjustments = answers.filter(a => a.strategyUsed);
        if (strategicAdjustments.length > 0) {
          addLog(`⚠️ Applied strategic adjustments to ${strategicAdjustments.length} fields (Salary/Culture).`);
        }

        setStage('filling');

        // Simulate typing
        await new Promise(r => setTimeout(r, 1500));
        if (!mounted) return;
        setStage('review');
        addLog(`Form pre-filled. Waiting for user confirmation...`);

      } catch (e) {
        addLog(`Error: ${(e as Error).message}`);
      }
    };

    runSequence();

    return () => { mounted = false; };
  }, [job, profile]);

  const handleFieldChange = (id: string, newValue: string) => {
    setFormFields(prev => prev.map(f => f.id === id ? { ...f, value: newValue, confidence: 100 } : f));
  };

  const handleSubmit = async () => {
    setStage('submitting');
    addLog("Submitting application...");

    // Simulate Network Request
    await new Promise(r => setTimeout(r, 2000));

    // Capture "Screenshot"
    addLog("Capturing confirmation receipt...");
    const fakeScreenshot = `https://placehold.co/600x400/18181b/FFF?text=Application+Submitted+to+${encodeURIComponent(job.company)}`;
    setScreenshot(fakeScreenshot);

    setStage('success');
    addLog("Application successfully submitted!");

    setTimeout(() => {
      onComplete({
        status: 'success',
        predictedFields: formFields,
        screenshots: [fakeScreenshot],
        submittedDate: Date.now()
      });
    }, 2000);
  };

  return {
    stage,
    logs,
    formFields,
    screenshot,
    logsEndRef,
    handleFieldChange,
    handleSubmit,
    setStage,
    setLogs,
    setFormFields,
    setScreenshot
  };
};
