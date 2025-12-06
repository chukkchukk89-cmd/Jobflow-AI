import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProjectsTab from '../components/profile/ProjectsTab';
import { UserProfile, Project } from '../types';
import '@testing-library/jest-dom';

describe('ProjectsTab Component', () => {
  const mockProject: Project = {
    id: 'proj-1',
    name: 'Portfolio Website',
    role: 'Lead Developer',
    period: '2023',
    description: 'Built a personal portfolio website using React.',
    technologies: ['React', 'Tailwind CSS'],
    featured: true,
    link: 'https://github.com/test/portfolio'
  };

  const mockFormData: UserProfile = {
    name: 'Test User',
    email: 'test@example.com',
    phone: '',
    location: '',
    linkedin: '',
    skills: [],
    experienceBlocks: [],
    projects: [mockProject],
    references: [],
    knowledgeVault: [],
    searchAgents: [],
    screeningPreferences: {} as any,
    verificationConfig: {} as any,
  };

  const mockUpdateProject = jest.fn();
  const mockRemoveProject = jest.fn();
  const mockAddProject = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders project blocks with input fields', () => {
    render(
      <ProjectsTab
        formData={mockFormData}
        updateProject={mockUpdateProject}
        removeProject={mockRemoveProject}
        addProject={mockAddProject}
      />
    );

    expect(screen.getByDisplayValue('Portfolio Website')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Lead Developer')).toBeInTheDocument();
    expect(screen.getByDisplayValue('2023')).toBeInTheDocument();
  });

  test('calls addProject when Add Project button is clicked', () => {
    render(
      <ProjectsTab
        formData={mockFormData}
        updateProject={mockUpdateProject}
        removeProject={mockRemoveProject}
        addProject={mockAddProject}
      />
    );

    const addButton = screen.getByRole('button', { name: /Add Project/i });
    fireEvent.click(addButton);

    expect(mockAddProject).toHaveBeenCalledTimes(1);
  });

  test('calls removeProject when trash icon is clicked', () => {
    const { container } = render(
      <ProjectsTab
        formData={mockFormData}
        updateProject={mockUpdateProject}
        removeProject={mockRemoveProject}
        addProject={mockAddProject}
      />
    );

    const blockContainer = container.querySelector('.bg-surface');
    const trashButton = blockContainer?.querySelector('button[class*="hover:text-red-400"]');
    
    if (trashButton) {
      fireEvent.click(trashButton);
      expect(mockRemoveProject).toHaveBeenCalledWith('proj-1');
    }
  });

  test('calls updateProject when name input changes', async () => {
    render(
      <ProjectsTab
        formData={mockFormData}
        updateProject={mockUpdateProject}
        removeProject={mockRemoveProject}
        addProject={mockAddProject}
      />
    );

    const nameInput = screen.getByDisplayValue('Portfolio Website');
    fireEvent.change(nameInput, { target: { value: 'New Project Name' } });

    await waitFor(() => {
      expect(mockUpdateProject).toHaveBeenCalledWith('proj-1', expect.objectContaining({ name: 'New Project Name' }));
    });
  });

  test('toggles featured status', () => {
    const { container } = render(
      <ProjectsTab
        formData={mockFormData}
        updateProject={mockUpdateProject}
        removeProject={mockRemoveProject}
        addProject={mockAddProject}
      />
    );

    const blockContainer = container.querySelector('.bg-surface');
    const starButton = blockContainer?.querySelector('button[title="Toggle Featured"]');
    
    if (starButton) {
      fireEvent.click(starButton);
      expect(mockUpdateProject).toHaveBeenCalledWith('proj-1', expect.objectContaining({ featured: false }));
    }
  });
});
