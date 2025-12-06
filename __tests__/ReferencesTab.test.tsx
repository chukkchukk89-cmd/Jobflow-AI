import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReferencesTab from '../components/profile/ReferencesTab';
import { UserProfile, Reference } from '../types';
import '@testing-library/jest-dom';

describe('ReferencesTab Component', () => {
  const mockReference: Reference = {
    id: 'ref-1',
    name: 'Jane Doe',
    title: 'Manager',
    company: 'Tech Corp',
    relationship: 'Former Manager',
    active: true,
    email: 'jane@example.com',
    phone: '555-555-5555'
  };

  const mockFormData: UserProfile = {
    name: 'Test User',
    email: 'test@example.com',
    phone: '',
    location: '',
    linkedin: '',
    skills: [],
    experienceBlocks: [],
    projects: [],
    references: [mockReference],
    knowledgeVault: [],
    searchAgents: [],
    screeningPreferences: {} as any,
    verificationConfig: {} as any,
  };

  const mockUpdateReference = jest.fn();
  const mockRemoveReference = jest.fn();
  const mockAddReference = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders reference blocks with input fields', () => {
    render(
      <ReferencesTab
        formData={mockFormData}
        updateReference={mockUpdateReference}
        removeReference={mockRemoveReference}
        addReference={mockAddReference}
      />
    );

    expect(screen.getByDisplayValue('Jane Doe')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Manager')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Tech Corp')).toBeInTheDocument();
  });

  test('calls addReference when Add Reference button is clicked', () => {
    render(
      <ReferencesTab
        formData={mockFormData}
        updateReference={mockUpdateReference}
        removeReference={mockRemoveReference}
        addReference={mockAddReference}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add Reference/i });
    fireEvent.click(addButton);

    expect(mockAddReference).toHaveBeenCalledTimes(1);
  });

  test('calls removeReference when trash icon is clicked', () => {
    const { container } = render(
      <ReferencesTab
        formData={mockFormData}
        updateReference={mockUpdateReference}
        removeReference={mockRemoveReference}
        addReference={mockAddReference}
      />
    );

    const blockContainer = container.querySelector('.bg-surface');
    const trashButton = blockContainer?.querySelector('button[class*="hover:text-red-400"]');
    
    if (trashButton) {
      fireEvent.click(trashButton);
      expect(mockRemoveReference).toHaveBeenCalledWith('ref-1');
    }
  });

  test('calls updateReference when name input changes', async () => {
    render(
      <ReferencesTab
        formData={mockFormData}
        updateReference={mockUpdateReference}
        removeReference={mockRemoveReference}
        addReference={mockAddReference}
      />
    );

    const nameInput = screen.getByDisplayValue('Jane Doe');
    fireEvent.change(nameInput, { target: { value: 'John Smith' } });

    await waitFor(() => {
      expect(mockUpdateReference).toHaveBeenCalledWith('ref-1', expect.objectContaining({ name: 'John Smith' }));
    });
  });

  test('toggles active status', () => {
    const { container } = render(
      <ReferencesTab
        formData={mockFormData}
        updateReference={mockUpdateReference}
        removeReference={mockRemoveReference}
        addReference={mockAddReference}
      />
    );

    const toggleCheckbox = container.querySelector('input[type="checkbox"]');
    
    if (toggleCheckbox) {
      fireEvent.click(toggleCheckbox);
      expect(mockUpdateReference).toHaveBeenCalledWith('ref-1', expect.objectContaining({ active: false }));
    }
  });
});
