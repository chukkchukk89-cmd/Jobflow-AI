
import { UserProfile } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

export const uploadResume = async (file: File): Promise<Partial<UserProfile>> => {
  const formData = new FormData();
  formData.append('resume', file);

  try {
    const response = await fetch(`${API_BASE_URL}/profile/upload-resume`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorBody = await response.json();
      throw new Error(errorBody.error || 'Failed to upload and parse resume.');
    }

    return await response.json();
  } catch (error) {
    console.error('Error uploading resume:', error);
    throw error;
  }
};
