
import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Loader2, FileText } from 'lucide-react';

interface ProfileUploaderProps {
  onUploadComplete: (parsedData: any) => void;
  isParsing: boolean;
  setIsParsing: (isParsing: boolean) => void;
}

const ProfileUploader: React.FC<ProfileUploaderProps> = ({ onUploadComplete, isParsing, setIsParsing }) => {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsParsing(true);
    setError(null);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await fetch('/api/profile/upload-resume', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        let errorMessage = 'Failed to parse resume.';
        try {
          const errorBody = await response.json();
          errorMessage = errorBody.error || errorMessage;
        } catch {
          errorMessage = `Server error: ${response.status} ${response.statusText}. Make sure the backend server is running on port 3001.`;
        }
        throw new Error(errorMessage);
      }

      const parsedData = await response.json();
      onUploadComplete(parsedData);
    } catch (err: any) {
      if (err.message.includes('Failed to fetch')) {
        setError('Connection failed. Make sure the backend server is running on http://localhost:3001');
      } else {
        setError(err.message || 'An unknown error occurred.');
      }
    } finally {
      setIsParsing(false);
    }
  }, [onUploadComplete, setIsParsing]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
      'text/plain': ['.txt'],
    },
    maxFiles: 1,
  });

  return (
    <div className="mb-8">
      <div
        {...getRootProps()}
        className={`p-8 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-colors
          ${isDragActive ? 'border-primary bg-primary/10' : 'border-zinc-700 hover:border-primary hover:bg-zinc-900/50'}
          ${isParsing ? 'cursor-wait' : ''}`}
      >
        <input {...getInputProps()} />
        {isParsing ? (
          <div className="flex flex-col items-center justify-center text-zinc-400">
            <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
            <p className="font-bold text-lg">AI is analyzing your resume...</p>
            <p>This may take a moment.</p>
          </div>
        ) : acceptedFiles.length > 0 ? (
            <div className="flex flex-col items-center justify-center text-green-400">
                <FileText className="w-10 h-10 mb-4" />
                <p className="font-bold text-lg">{acceptedFiles[0].name}</p>
                <p>Drop here or click to upload a different file.</p>
            </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-zinc-400">
            <UploadCloud className="w-10 h-10 mb-4" />
            <p className="font-bold text-lg">Upload Your Resume</p>
            <p>Drag & drop a file here, or click to select. (PDF, DOCX, TXT)</p>
            <p className="text-sm text-zinc-500 mt-1">Let the AI auto-fill your profile.</p>
          </div>
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
    </div>
  );
};

export default ProfileUploader;
