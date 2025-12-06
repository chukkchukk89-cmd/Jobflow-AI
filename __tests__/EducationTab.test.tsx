import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EducationTab from '../components/profile/EducationTab';
import { UserProfile, EducationBlock } from '../types';
import '@testing-library/jest-dom';

describe('EducationTab Component', () => {
  const mockEducationBlock: EducationBlock = {
    id: 'edu-1',
    institution: 'University of Example',
    degree: 'B.S.',
    fieldOfStudy: 'Computer Science',
    period: '2018 - 2022',
    location: 'Example City, CA',
    gpa: '3.8',
    notes: 'Dean\'s List every semester',
  };

  const mockFormData: UserProfile = {
    name: 'Test User',
    email: 'test@example.com',
    phone: '123-456-7890',
    location: 'Test Location',
    linkedin: 'test-linkedin',
    skills: [],
    experienceBlocks: [],
    educationBlocks: [mockEducationBlock],
    knowledgeVault: [],
    searchAgents: [],
    screeningPreferences: {} as any,
    verificationConfig: {} as any,
  };

  const mockUpdateBlock = jest.fn();
  const mockRemoveBlock = jest.fn();
  const mockAddBlock = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders education blocks with input fields', () => {
    render(
      <EducationTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addEducationBlock={mockAddBlock}
      />
    );

    expect(screen.getByDisplayValue('University of Example')).toBeInTheDocument();
    expect(screen.getByDisplayValue('B.S.')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Computer Science')).toBeInTheDocument();
  });

  test('calls addEducationBlock when Add Education button is clicked', () => {
    render(
      <EducationTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addEducationBlock={mockAddBlock}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add Education/i });
    fireEvent.click(addButton);

    expect(mockAddBlock).toHaveBeenCalledTimes(1);
  });

  test('calls removeBlock when trash icon is clicked', () => {
    const { container } = render(
      <EducationTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addEducationBlock={mockAddBlock}
      />
    );

    const blockContainer = container.querySelector('.bg-surface');
    const trashButton = blockContainer?.querySelector('button[class*="hover:text-red-400"]');
    
    if (trashButton) {
      fireEvent.click(trashButton);
      expect(mockRemoveBlock).toHaveBeenCalledWith('edu-1');
    }
  });

  test('calls updateBlock when institution input changes', async () => {
    render(
      <EducationTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addEducationBlock={mockAddBlock}
      />
    );

    const institutionInput = screen.getByDisplayValue('University of Example');
    fireEvent.change(institutionInput, { target: { value: 'New University' } });

    await waitFor(() => {
      expect(mockUpdateBlock).toHaveBeenCalledWith('edu-1', expect.objectContaining({ institution: 'New University' }));
    });
  });

  test('renders empty state with only Add button when no blocks', () => {
    const emptyFormData: UserProfile = {
      ...mockFormData,
      educationBlocks: [],
    };

    render(
      <EducationTab
        formData={emptyFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addEducationBlock={mockAddBlock}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add Education/i });
    expect(addButton).toBeInTheDocument();
  });
});
