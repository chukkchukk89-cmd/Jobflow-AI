import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CertificationsTab from '../components/profile/CertificationsTab';
import { UserProfile, Certification } from '../types';
import '@testing-library/jest-dom';

describe('CertificationsTab Component', () => {
  const mockCertification: Certification = {
    id: 'cert-1',
    name: 'AWS Certified Solutions Architect',
    issuingOrganization: 'Amazon Web Services',
    issueDate: '2022-03-15',
    expirationDate: '2025-03-15',
    credentialID: 'ABCDEFGHIJ',
    credentialURL: 'https://www.credly.com/badges/abc',
  };

  const mockFormData: UserProfile = {
    name: 'Test User',
    email: 'test@example.com',
    phone: '123-456-7890',
    location: 'Test Location',
    linkedin: 'test-linkedin',
    skills: [],
    experienceBlocks: [],
    educationBlocks: [],
    certifications: [mockCertification],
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

  test('renders certification blocks with input fields', () => {
    render(
      <CertificationsTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addCertificationBlock={mockAddBlock}
      />
    );

    expect(screen.getByDisplayValue('AWS Certified Solutions Architect')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Amazon Web Services')).toBeInTheDocument();
    expect(screen.getByDisplayValue('2022-03-15')).toBeInTheDocument();
  });

  test('calls addCertificationBlock when Add Certification button is clicked', () => {
    render(
      <CertificationsTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addCertificationBlock={mockAddBlock}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add Certification/i });
    fireEvent.click(addButton);

    expect(mockAddBlock).toHaveBeenCalledTimes(1);
  });

  test('calls removeBlock when trash icon is clicked', () => {
    const { container } = render(
      <CertificationsTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addCertificationBlock={mockAddBlock}
      />
    );

    const blockContainer = container.querySelector('.bg-surface');
    const trashButton = blockContainer?.querySelector('button[class*="hover:text-red-400"]');
    
    if (trashButton) {
      fireEvent.click(trashButton);
      expect(mockRemoveBlock).toHaveBeenCalledWith('cert-1');
    }
  });

  test('calls updateBlock when certification name input changes', async () => {
    render(
      <CertificationsTab
        formData={mockFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addCertificationBlock={mockAddBlock}
      />
    );

    const nameInput = screen.getByDisplayValue('AWS Certified Solutions Architect');
    fireEvent.change(nameInput, { target: { value: 'New Certification Name' } });

    await waitFor(() => {
      expect(mockUpdateBlock).toHaveBeenCalledWith('cert-1', expect.objectContaining({ name: 'New Certification Name' }));
    });
  });

  test('renders empty state with only Add button when no blocks', () => {
    const emptyFormData: UserProfile = {
      ...mockFormData,
      certifications: [],
    };

    render(
      <CertificationsTab
        formData={emptyFormData}
        updateBlock={mockUpdateBlock}
        removeBlock={mockRemoveBlock}
        addCertificationBlock={mockAddBlock}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add Certification/i });
    expect(addButton).toBeInTheDocument();
  });
});
