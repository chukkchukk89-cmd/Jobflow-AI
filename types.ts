
export enum View {
  DASHBOARD = 'DASHBOARD',
  AUTOPILOT = 'AUTOPILOT',
  TRACKER = 'TRACKER',
  PROFILE = 'PROFILE',
  INSIGHTS = 'INSIGHTS'
}

export enum JobStatus {
  DISCOVERED = 'DISCOVERED',
  ANALYZING = 'ANALYZING',
  READY_TO_APPLY = 'READY_TO_APPLY',
  APPLIED = 'APPLIED',
  INTERVIEW = 'INTERVIEW',
  REJECTED = 'REJECTED',
  OFFER = 'OFFER'
}

export type CoverLetterStyle = 'auto' | 'standard' | 'short' | 'story' | 'sales';
export type VerificationStrictness = 'LENIENT' | 'STRICT';

export type ExperienceLevel = 'early-career' | 'intermediate' | 'experienced' | 'leadership';

export interface SearchAgent {
  id: string;
  role: string; // e.g. "Senior Frontend Developer", "Product Manager"
  location: string;
  remote: boolean;
  experienceLevel?: ExperienceLevel; // e.g. "early-career", "intermediate", "experienced", "leadership"
  vibe?: string[]; // e.g. "startup", "corporate", "fast-paced"
  field?: string[]; // e.g. "FinTech", "HealthTech"
  salary?: string; // e.g. ">150k USD"
  frequency: 'hourly' | 'daily' | 'weekly';
  lastRun?: number;
  isActive: boolean;
}

export interface StructuredAchievement {
  action: string; // e.g. "Architected", "Led"
  toolOrSkill: string; // e.g. "React", "Cross-functional Team"
  quantitativeMetric: string | null; // e.g. "40%"
  qualitativeResult: string; // e.g. "Improved scalability"
  context: string; // e.g. "Migration from legacy monolith"
  sourceSnippetId: string; // ID of the ExperienceBlock or Achievement this came from
}

export interface ExperienceBlock {
  id: string;
  role: string;
  company: string;
  location?: string; // e.g. "New York, NY" or "Remote"
  period: string;
  summary?: string; // High-level overview of the role/company
  responsibilities?: string; // Standard day-to-day duties
  content: string; // Focus on Achievements/Bullet points
  tags: string[]; // e.g. "Leadership", "React"
  embedding?: number[]; // Vector embedding for RAG
  structuredData?: StructuredAchievement[]; // Pre-processed facts for Constrained Generation
}

export interface EducationBlock {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  period: string; // e.g., "2018 - 2022" or "Graduated 2022"
  location?: string;
  gpa?: string;
  notes?: string; // e.g., "Dean's List, Relevant Coursework"
  tags?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuingOrganization: string;
  issueDate: string; // YYYY-MM-DD
  expirationDate?: string; // YYYY-MM-DD
  credentialID?: string;
  credentialURL?: string;
  tags?: string[];
}

export interface Project {
  id: string;
  name: string;
  role: string; // e.g., "Lead Developer", "Contributor"
  period: string; // e.g., "2023", "Jan 2022 - Mar 2022"
  description: string;
  technologies: string[]; // e.g., "React", "Node.js"
  link?: string; // e.g., GitHub URL or live demo
  featured: boolean; // Whether to prioritize this on the resume
}

export interface Reference {
  id: string;
  name: string;
  title: string;
  company: string;
  email?: string;
  phone?: string;
  relationship: string; // e.g., "Former Manager", "Colleague"
  active: boolean; // Toggle to include in auto-apply data
}

export interface Achievement {
  id: string;
  sourceRole: string; // e.g. "Senior Dev @ TechCorp"
  originalText: string;
  enhancedText: string; // Action-Result Metric format
  category: 'Technical' | 'Leadership' | 'Operational' | 'Sales' | 'Creative';
  metrics: string[]; // e.g. ["40% speedup", "$1M revenue"]
  tags: string[];
  impactScore: number; // 0-100
  embedding?: number[]; // Vector embedding for RAG
  structuredData?: StructuredAchievement[]; // Pre-processed facts for Constrained Generation
}

export interface SalaryPreferences {
  desired: string;
  currency: string;
  strategy: 'fixed' | 'market_aligned' | 'aggressive';
}

export interface Logistics {
  workAuthorization: string;
  relocation: 'Yes' | 'No' | 'Negotiable';
  noticePeriod: string;
}

export interface Demographics {
  disabilities: 'Yes' | 'No' | 'Decline';
  veteranStatus: string;
  gender: string;
  ethnicity: string;
}

export interface ScreeningPreferences {
  salary: SalaryPreferences;
  logistics: Logistics;
  demographics: Demographics;
  website?: string;
  github?: string;
}

// Self-Training / Continual Learning Memory
export interface LearnedPattern {
  id: string;
  content: string; // e.g. "Led X to Y resulting in Z" or specific tone description
  type: 'bullet' | 'tone' | 'formatting' | 'keyword';
  confidence: number; // 1-100, increases with multiple successes
  sourceJobId: string; // where this pattern was learned
}

export interface AdaptiveLearning {
  patterns: LearnedPattern[];
  evolvedArchetype: string; // e.g. "Growth-Minded Technical Leader" - The system's optimized view of the user
  successRate: number;
  lastTrained: number;
}

export interface VerificationConfig {
    strictness: VerificationStrictness;
    requireActionVerb: boolean;
}

export interface UserProfile {
  name: string;
  title: string;
  industry?: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  experienceBlocks: ExperienceBlock[];
  educationBlocks?: EducationBlock[]; // New: Education section
  certifications?: Certification[];    // New: Certifications section
  projects?: Project[];                // New: Projects section
  references?: Reference[];            // New: References section
  knowledgeVault: Achievement[]; // The atomic library of achievements
  skills: string[];
  searchAgents: SearchAgent[];
  screeningPreferences: ScreeningPreferences;
  adaptiveLearning?: AdaptiveLearning; // The AI's evolved understanding of what works for this user
  verificationConfig: VerificationConfig;

  // Legacy fallback
  experience?: string;
}

export type ProfileTab = 'general' | 'experience' | 'education' | 'certifications' | 'projects' | 'references' | 'vault' | 'autofill' | 'agents' | 'evolution';

export interface HumanFactorMetrics {
  scanScore: number; // 0-100 probability of passing the 7-second scan
  visualAnchorPoints: string[]; // Words that naturally draw the eye (e.g. Numbers, Capitalized Skills)
  fPatternAlignment: 'High' | 'Medium' | 'Low'; // How well critical info loads on the left
  quantifierDensity: number; // Percentage of bullets containing metrics
  firstBulletHooks: string[]; // Critique of the first bullet of each block
}

export interface ResumeStructure {
  summary: string;
  selectedExperience: ExperienceBlock[];
  skills: string[];
  reframingRationale?: string; // Explains how the AI reframed the experience (e.g. "Emphasized Leadership")
  humanFactorMetrics?: HumanFactorMetrics;
}

export interface ApplicationVersion {
  id: string;
  timestamp: number;
  resume: ResumeStructure;
  coverLetter: string;
  atsScore: number;
}

export interface FormField {
  id: string;
  label: string;
  value: string;
  confidence: number; // 0-100
  requiresHumanReview: boolean;
  strategyUsed?: string; // e.g. "Market Adjustment: Bumped from 150k to 165k"
  rationale?: string; // Explanation for the user
}

// Deep Semantic Intelligence
export interface SemanticAnalysis {
  roleArchetype: string; // e.g. "Enterprise Sales Hunter", "Pixel-Perfect UI Engineer"
  impliedCompetencies: string[]; // e.g. "Ambiguity Tolerance", "Cross-functional Leadership"
  cultureTone: string; // e.g. "Startup Casual", "Corporate Formal", "Academic"
  toneInstructions: string; // Specific writing advice: "Use active verbs, be concise"
  
  // Behavioral Mirroring
  linguisticMirroring?: {
      adjectives: string[]; // e.g. "Relentless", "Scrappy", "World-class"
      sentenceStructure: string; // e.g. "Punchy, direct, action-oriented"
      valueKeywords: string[]; // e.g. "Bias for Action", "First Principles"
  };

  companyDNA?: { // Corporate Intelligence
    name: string;
    cultureSignature: string; // e.g. "Amazon Leadership Principles", "Googley"
    description: string; // "Emphasis on ownership and bias for action"
  };
  atsHeuristics: {
    required: string[];
    preferred: string[];
    niceToHave: string[];
    missingCritical: string[]; // Critical keywords missing from user profile
  };
}

// From Step 1 of the user's plan
export interface KnowledgeVaultItem {
  id?: number;
  type: string;
  rawText: string;
  parsed?: any; // To store extracted facts or other processed data
  createdAt: Date;
  immutableFlag: boolean;
  embedding?: number[];
}

export interface FactRecord {
  id?: number;
  vaultId: number;
  actions: string[];
  tools: string[];
  metrics: string[];
  contexts: string[];
  confidence: number;
  originalText: string;
}

export interface GeneratedArtifact {
  id?: number;
  type: 'resume' | 'cover_letter';
  content: ResumeStructure | string;
  provenance: { vaultId: number; score: number }[];
  createdAt: Date;
  jobId: string;
}

export interface Constraint {
  id?: number;
  type: 'forbidden_word' | 'forbidden_phrase' | 'job_pattern';
  payload: any;
  active: boolean;
}

// This will now be our main "Job" type, matching the ApplicationLog table
export interface Job {
  id: string; // From original job posting
  title: string;
  company: string;
  location: string;
  description: string;
  url?: string;
  salary?: string;
  postedDate?: string;
  status: JobStatus;
  source: string;
  tags: string[];
  matchScore?: number;
  
  // Core Intelligence Data
  semanticAnalysis?: SemanticAnalysis;

  atsAnalysis?: {
    missingKeywords: string[];
    foundKeywords: string[];
    score: number;
  };

  analysis?: {
    pros: string[];
    cons: string[];
    missingSkills: string[];
    strategy: string;
  };
  
  // Current active application state
  applicationMaterials?: {
    coverLetter: string;
    resume: ResumeStructure;
    interviewPrep?: string;
    emailDraft: string;
  };

  applicationVersions?: ApplicationVersion[];

  // Auto-Apply Session Data
  autoApply?: {
    status: 'idle' | 'in-progress' | 'success' | 'failed';
    predictedFields: FormField[];
    screenshots: string[]; // URLs to captured screenshots
    submittedDate?: number;
  };
  
  // Fields from ApplicationLog
  artifactId?: number;
  screenshot?: string;
  notes?: string;
}


export interface LogEntry {
  timestamp: number;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'action';
  agentName?: string;
}

// Analytics & Insights Interfaces

export interface SkillGap {
  skill: string;
  frequency: number;
  impact: 'High' | 'Medium' | 'Low';
  suggestedResource: string;
}

export interface ResumePerformance {
  versionId: string;
  summarySnippet: string;
  applicationCount: number;
  interviewCount: number;
  successRate: number;
}

export interface BehaviorTrend {
  trend: string; // e.g., "Applying to more Hybrid roles"
  recommendation: string; // e.g., "Update Search Agent to include 'Hybrid'"
  type: 'positive' | 'neutral' | 'warning';
}

export interface OptimizationStrategy {
  bestTimeWindow: string; // e.g., "Tuesday Morning (9AM - 11AM)"
  sourceEffectiveness: { source: string; rate: number }[]; // e.g. LinkedIn: 15%, Indeed: 2%
  contentStrategy: string; // e.g. "Use 'Leadership' archetype bullets"
  ghostingRiskFactors: string[]; // e.g. "Series B Startups", "FinTech"
  overallWinRate: number; // Calculated probability
}

export interface LearningInsight {
  skillGaps: SkillGap[];
  resumePerformance: ResumePerformance[];
  behaviorTrends: BehaviorTrend[];
  optimizationStrategy?: OptimizationStrategy;
  lastAnalyzed: number;
}
