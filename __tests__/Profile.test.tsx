import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Profile from '../components/Profile';
import { UserProfile, ExperienceBlock, EducationBlock, Certification } from '../types';
import '@testing-library/jest-dom';

// Mock the services
jest.mock('../services/geminiService', () => ({
  generateAchievements: jest.fn().mockResolvedValue('• Mocked achievement 1\n• Mocked achievement 2'),
  suggestSkills: jest.fn().mockResolvedValue(['Suggested Skill 1', 'Suggested Skill 2', 'Existing Skill', 'Another Existing Skill']), // Mock for suggestSkills
}));

jest.mock('../services/profileService', () => ({
  saveProfile: jest.fn().mockResolvedValue({}),
}));

describe('Profile Component', () => {
  const mockExperienceBlock: ExperienceBlock = {
    id: 'exp-1',
    role: 'Senior Developer',
    company: 'Tech Corp',
    period: '2020 - Present',
    content: '• Led team of 5 developers',
    tags: [],
  };

  const mockEducationBlock: EducationBlock = {
    id: 'edu-1',
    institution: 'University of Test',
    degree: 'B.S.',
    fieldOfStudy: 'Computer Science',
    period: '2018 - 2022',
    location: 'Test City, CA',
  };

  const mockCertification: Certification = {
    id: 'cert-1',
    name: 'AWS Certified',
    issuingOrganization: 'AWS',
    issueDate: '2022-01-01',
  };

  const mockProfile: UserProfile = {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '',
    location: '',
    summary: '',
    title: '',
    linkedin: '',
    skills: ['Existing Skill', 'Another Existing Skill'],
    experienceBlocks: [mockExperienceBlock],
    educationBlocks: [mockEducationBlock],
    certifications: [mockCertification],
    knowledgeVault: [],
    searchAgents: [],
    screeningPreferences: {
      salary: {
        desired: '',
        currency: '',
        strategy: 'market_aligned',
      },
      logistics: {
        workAuthorization: '',
        relocation: 'No',
        noticePeriod: '',
      },
      demographics: {
        disabilities: 'Decline',
        veteranStatus: '',
        gender: '',
        ethnicity: '',
      },
    },
    verificationConfig: {} as any,
  };

  const mockOnSave = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // --- General Info Tab Tests ---
  describe('General Info Tab - Skill Suggestions', () => {
    beforeEach(async () => {
        render(<Profile profile={mockProfile} onSave={mockOnSave} />);
        const generalInfoTab = await screen.findByRole('button', { name: /General Info/i });
        fireEvent.click(generalInfoTab); // Explicitly navigate to General Info tab
    });

    test('AI skill suggestion button is present and clickable', async () => {
      // Find the button by its text content directly, or by its unique class if accessible name is tricky
      const suggestButton = await screen.findByText(/Suggest with AI/i);
      expect(suggestButton).toBeInTheDocument();
      // Ensure it's actually a button
      expect(suggestButton.closest('button')).toBeInTheDocument();
      fireEvent.click(suggestButton.closest('button') || suggestButton); // Click the button element
      await waitFor(() => {
        expect(require('../services/geminiService').suggestSkills).toHaveBeenCalledTimes(1);
      });
    });

    test('displays suggested skills after AI generation', async () => {
      const suggestButton = await screen.findByText(/Suggest with AI/i);
      fireEvent.click(suggestButton.closest('button') || suggestButton);

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /Suggested Skill 1/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Suggested Skill 2/i })).toBeInTheDocument();
      });
    });

    test('adds a suggested skill to the profile when clicked', async () => {
      const suggestButton = await screen.findByText(/Suggest with AI/i);
      fireEvent.click(suggestButton.closest('button') || suggestButton);

      let skillsInput = screen.getByDisplayValue('Existing Skill, Another Existing Skill');
      expect(skillsInput.value).toBe('Existing Skill, Another Existing Skill');

      await waitFor(async () => { // Wait for suggestions to appear
        const suggestedSkillButton = await screen.findByRole('button', { name: /Suggested Skill 1/i });
        fireEvent.click(suggestedSkillButton);
      });
      
      skillsInput = screen.getByDisplayValue('Existing Skill, Another Existing Skill, Suggested Skill 1');
      expect(skillsInput.value).toBe('Existing Skill, Another Existing Skill, Suggested Skill 1');
    });

    test('does not display suggested skills already in the profile', async () => {
      const suggestButton = await screen.findByText(/Suggest with AI/i);
      fireEvent.click(suggestButton.closest('button') || suggestButton);

      await waitFor(() => {
        // 'Existing Skill' is part of the mock return but should be filtered out because it's in mockProfile.skills
        expect(screen.queryByRole('button', { name: /Existing Skill/i })).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /Another Existing Skill/i })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Suggested Skill 1/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Suggested Skill 2/i })).toBeInTheDocument();
      });
    });
  });

  // --- Other Tab Tests (keeping them as is for now) ---
  test('renders General Info tab by default', () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    expect(screen.getByRole('button', { name: /General Info/i })).toHaveClass('bg-zinc-800');
  });

  // --- Experience Tab Tests ---
  test('renders Profile component with existing experience blocks', () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    // Navigate to experience tab
    const experienceTab = screen.getByRole('button', { name: /Modular Resume/i });
    fireEvent.click(experienceTab);
    
    expect(screen.getByDisplayValue('Senior Developer')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Tech Corp')).toBeInTheDocument();
  });

  test('adds a new experience block when "Add Work Experience" button is clicked', async () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    // Navigate to experience tab
    const experienceTab = screen.getByRole('button', { name: /Modular Resume/i });
    fireEvent.click(experienceTab);
    
    // Find and click the "Add Work Experience" button
    const addButton = screen.getByRole('button', { name: /Add Work Experience/i });
    fireEvent.click(addButton);
    
    // Wait for the new block inputs to appear
    await waitFor(() => {
      const roleInputs = screen.getAllByPlaceholderText('Job Title');
      expect(roleInputs.length).toBe(2); // Original + new block
    });
  });

  test('removes an experience block when trash icon is clicked', async () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    // Navigate to experience tab
    const experienceTab = screen.getByRole('button', { name: /Modular Resume/i });
    fireEvent.click(experienceTab);
    
    // Initially should have 1 block
    let roleInputs = screen.getAllByPlaceholderText('Job Title');
    expect(roleInputs.length).toBe(1);
    
    // Find and click the trash button
    const blockContainer = screen.getByDisplayValue('Senior Developer').closest('.bg-surface');
    const trashButton = blockContainer?.querySelector('button svg.lucide-trash2')?.closest('button');
    
    if (trashButton) {
      fireEvent.click(trashButton);
      
      await waitFor(() => {
        roleInputs = screen.queryAllByPlaceholderText('Job Title');
        expect(roleInputs.length).toBe(0);
      });
    } else {
        throw new Error("Trash button not found");
    }
  });

  test('updates experience block data when input fields change', async () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    // Navigate to experience tab
    const experienceTab = screen.getByRole('button', { name: /Modular Resume/i });
    fireEvent.click(experienceTab);
    
    const roleInput = screen.getByDisplayValue('Senior Developer') as HTMLInputElement;
    
    fireEvent.change(roleInput, { target: { value: 'Principal Engineer' } });
    
    await waitFor(() => {
      expect(roleInput.value).toBe('Principal Engineer');
    });
  });

  // --- Education Tab Tests ---
  test('renders Education tab and existing education blocks', () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    const educationTab = screen.getByRole('button', { name: /Education/i });
    fireEvent.click(educationTab);

    expect(educationTab).toHaveClass('bg-zinc-800');
    expect(screen.getByDisplayValue('University of Test')).toBeInTheDocument();
    expect(screen.getByDisplayValue('B.S.')).toBeInTheDocument();
  });

  test('adds a new education block when "Add Education" button is clicked', async () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    const educationTab = screen.getByRole('button', { name: /Education/i });
    fireEvent.click(educationTab);

    const addButton = screen.getByRole('button', { name: /Add Education/i });
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getAllByPlaceholderText('Institution Name (e.g., University of XYZ)').length).toBe(2);
    });
  });

  test('removes an education block when trash icon is clicked', async () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    const educationTab = screen.getByRole('button', { name: /Education/i });
    fireEvent.click(educationTab);

    let institutionInputs = screen.getAllByPlaceholderText('Institution Name (e.g., University of XYZ)');
    expect(institutionInputs.length).toBe(1);

    const blockContainer = screen.getByDisplayValue('University of Test').closest('.bg-surface');
    const trashButton = blockContainer?.querySelector('button svg.lucide-trash2')?.closest('button');

    if (trashButton) {
        fireEvent.click(trashButton);
        await waitFor(() => {
            institutionInputs = screen.queryAllByPlaceholderText('Institution Name (e.g., University of XYZ)');
            expect(institutionInputs.length).toBe(0);
        });
    } else {
        throw new Error("Trash button not found");
    }
  });

  // --- Certifications Tab Tests ---
  test('renders Certifications tab and existing certification blocks', () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    const certificationsTab = screen.getByRole('button', { name: /Certifications/i });
    fireEvent.click(certificationsTab);

    expect(certificationsTab).toHaveClass('bg-zinc-800');
    expect(screen.getByDisplayValue('AWS Certified')).toBeInTheDocument();
    expect(screen.getByDisplayValue('AWS')).toBeInTheDocument();
  });

  test('adds a new certification block when "Add Certification" button is clicked', async () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    const certificationsTab = screen.getByRole('button', { name: /Certifications/i });
    fireEvent.click(certificationsTab);

    const addButton = screen.getByRole('button', { name: /Add Certification/i });
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getAllByPlaceholderText('Certification Name (e.g., AWS Certified Solutions Architect)').length).toBe(2);
    });
  });

  test('removes a certification block when trash icon is clicked', async () => {
    render(<Profile profile={mockProfile} onSave={mockOnSave} />);
    
    const certificationsTab = screen.getByRole('button', { name: /Certifications/i });
    fireEvent.click(certificationsTab);

    let certNameInputs = screen.getAllByPlaceholderText('Certification Name (e.g., AWS Certified Solutions Architect)');
    expect(certNameInputs.length).toBe(1);

    const blockContainer = screen.getByDisplayValue('AWS Certified').closest('.bg-surface');
    const trashButton = blockContainer?.querySelector('button svg.lucide-trash2')?.closest('button');

    if (trashButton) {
        fireEvent.click(trashButton);
        await waitFor(() => {
            certNameInputs = screen.queryAllByPlaceholderText('Certification Name (e.g., AWS Certified Solutions Architect)');
            expect(certNameInputs.length).toBe(0);
        });
    } else {
        throw new Error("Trash button not found");
    }
  });
});
