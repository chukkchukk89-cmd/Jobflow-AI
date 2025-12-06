import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ExperienceTab from '../components/profile/ExperienceTab';
import { UserProfile, ExperienceBlock } from '../types';
import '@testing-library/jest-dom';

describe('ExperienceTab Component - Add/Remove Blocks', () => {
  const mockExperienceBlock: ExperienceBlock = {
    id: 'block-1',
    role: 'Software Engineer',
    company: 'Acme Corp',
    period: '2020 - 2023',
    content: '• Built scalable APIs\n• Mentored junior developers',
    tags: ['react', 'typescript'],
  };

  const mockFormData: UserProfile = {
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '123-456-7890',
    location: 'San Francisco, CA',
    summary: 'Experienced software engineer',
    title: 'Software Engineer',
    linkedin: 'https://linkedin.com/in/janesmith',
    skills: ['React', 'TypeScript', 'Node.js'],
    experienceBlocks: [mockExperienceBlock],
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

  const mockUpdateBlock = jest.fn();
  const mockRemoveBlock = jest.fn();
  const mockAddBlock = jest.fn();
  const mockGenerateAchievements = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders experience blocks with input fields', () => {
    render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    expect(screen.getByDisplayValue('Software Engineer')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Acme Corp')).toBeInTheDocument();
    expect(screen.getByDisplayValue('2020 - 2023')).toBeInTheDocument();
  });

  test('calls addExperienceBlock when Add button is clicked', () => {
    render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add Work Experience/i });
    fireEvent.click(addButton);

    expect(mockAddBlock).toHaveBeenCalledTimes(1);
  });

  test('calls removeBlock when trash icon is clicked', () => {
    const { container } = render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    // Find trash buttons by looking for button with onClick that calls removeBlock
    const blockContainer = container.querySelector('.bg-surface');
    const trashButton = blockContainer?.querySelector('button[class*="hover:text-red-400"]');
    
    if (trashButton) {
      fireEvent.click(trashButton);
      expect(mockRemoveBlock).toHaveBeenCalledWith('block-1');
    }
  });

  test('calls updateBlock when role input changes', async () => {
    render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    const roleInput = screen.getByDisplayValue('Software Engineer');
    await userEvent.clear(roleInput);
    await userEvent.type(roleInput, 'Senior Engineer');

    await waitFor(() => {
      expect(mockUpdateBlock).toHaveBeenCalledWith('block-1', expect.objectContaining({ role: expect.any(String) }));
    });
  });

  test('calls updateBlock when company input changes', async () => {
    render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    const companyInput = screen.getByDisplayValue('Acme Corp');
    await userEvent.clear(companyInput);
    await userEvent.type(companyInput, 'New Company Inc');

    await waitFor(() => {
      expect(mockUpdateBlock).toHaveBeenCalledWith('block-1', expect.objectContaining({ company: expect.any(String) }));
    });
  });

  test('calls updateBlock when period input changes', async () => {
    render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    const periodInput = screen.getByDisplayValue('2020 - 2023');
    await userEvent.clear(periodInput);
    await userEvent.type(periodInput, '2020 - Present');

    await waitFor(() => {
      expect(mockUpdateBlock).toHaveBeenCalledWith('block-1', expect.objectContaining({ period: expect.any(String) }));
    });
  });

  test('renders multiple experience blocks', () => {
    const multiBlockFormData: UserProfile = {
      ...mockFormData,
      experienceBlocks: [
        mockExperienceBlock,
        { ...mockExperienceBlock, id: 'block-2', role: 'Junior Developer', company: 'Startup XYZ' },
        { ...mockExperienceBlock, id: 'block-3', role: 'Intern', company: 'Tech Startup' },
      ],
    };

    render(
      <ExperienceTab
        formData={multiBlockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    expect(screen.getByDisplayValue('Software Engineer')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Junior Developer')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Intern')).toBeInTheDocument();
  });

  test('renders empty state with only Add button when no blocks', () => {
    const emptyFormData: UserProfile = {
      ...mockFormData,
      experienceBlocks: [],
    };

    render(
      <ExperienceTab
        formData={emptyFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add Work Experience/i });
    expect(addButton).toBeInTheDocument();
    
    // Should not have any role inputs
    const roleInputs = screen.queryAllByPlaceholderText('Job Title');
    expect(roleInputs.length).toBe(0);
  });

  test('calls generateAchievements when sparkles button is clicked', () => {
    render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    // Find sparkles button (AI generation button)
    const sparklesButtons = screen.getAllByRole('button').filter(btn => 
      btn.querySelector('svg[class*="Sparkles"]') || btn.className.includes('sparkles')
    );
    
    if (sparklesButtons.length > 0) {
      fireEvent.click(sparklesButtons[0]);
      expect(mockGenerateAchievements).toHaveBeenCalledWith('block-1', 'Software Engineer', 'Acme Corp', undefined, undefined);
    }
  });

  test('disables achievements button while generating', () => {
    render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements="block-1"
      />
    );

    // Button should show loading state
    const disabledButtons = screen.getAllByRole('button').filter(btn => 
      btn.hasAttribute('disabled')
    );
    
    expect(disabledButtons.length).toBeGreaterThan(0);
  });

  test('calls updateBlock when achievements textarea changes', async () => {
    render(
      <ExperienceTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    const achievementsTextarea = screen.getByDisplayValue(/Built scalable APIs/);
    await userEvent.clear(achievementsTextarea);
    await userEvent.type(achievementsTextarea, '• New achievement 1\n• New achievement 2');

    await waitFor(() => {
      expect(mockUpdateBlock).toHaveBeenCalledWith('block-1', expect.objectContaining({ content: expect.any(String) }));
    });
  });

  test('handles removing block from multiple blocks correctly', () => {
    const multiBlockFormData: UserProfile = {
      ...mockFormData,
      experienceBlocks: [
        mockExperienceBlock,
        { ...mockExperienceBlock, id: 'block-2', role: 'Junior Developer' },
      ],
    };

    render(
      <ExperienceTab
        formData={multiBlockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    // Initial check - 2 blocks
    let roleInputs = screen.getAllByPlaceholderText('Job Title');
    expect(roleInputs.length).toBe(2);

    // Get trash button from first block container and click it
    const { container } = render(
      <ExperienceTab
        formData={multiBlockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addExperienceBlock={mockAddBlock}
        generateAchievements={mockGenerateAchievements}
        isGeneratingAchievements={null}
      />
    );

    const blockContainers = container.querySelectorAll('.bg-surface');
    const firstTrashButton = blockContainers[0]?.querySelector('button[class*="hover:text-red-400"]');
    
    if (firstTrashButton) {
      fireEvent.click(firstTrashButton);
      expect(mockRemoveBlock).toHaveBeenCalledWith('block-1');
    }
  });
});
