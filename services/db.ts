
import Dexie, { Table } from 'dexie';

// From Step 1 of the user's plan
export interface KnowledgeVaultItem {
  id?: number;
  type: string;
  rawText: string;
  parsed?: any; // To store extracted facts or other processed data
  createdAt: Date;
  immutableFlag: boolean;
}

export interface FactRecord {
  id?: number;
  vaultId: number;
  actions: string[];
  tools: string[];
  metrics: string[];
  contexts: string[];
  confidence: number;
}

export interface GeneratedArtifact {
  id?: number;
  type: string;
  content: any;
  provenance: { vaultId: number; score: number }[];
  createdAt: Date;
}

export interface Constraint {
  id?: number;
  type: string;
  payload: any;
  active: boolean;
}

export interface ApplicationLog {
  id?: string; // Change to string for UUID from Job object
  jobMeta: any; 
  artifactId?: number;
  status: string; 
  screenshot?: string;
  notes?: string;
  // Add all other properties from the Job type
  [key: string]: any;
}

export interface UserProfileDB extends UserProfile {
  id?: number;
}


export class JobFlowDB extends Dexie {
  knowledgeVault!: Table<KnowledgeVaultItem>;
  factRecords!: Table<FactRecord>;
  generatedArtifacts!: Table<GeneratedArtifact>;
  constraints!: Table<Constraint>;
  applicationLogs!: Table<ApplicationLog>;
  profile!: Table<UserProfileDB>;

  constructor() {
    super('jobflow');
    this.version(1).stores({
      knowledgeVault: '++id, type, createdAt',
      factRecords: '++id, vaultId',
      generatedArtifacts: '++id, type, createdAt',
      constraints: '++id, type, active',
      applicationLogs: 'id, status', // Use job.id as the primary key
      profile: 'id',
    });
  }
}

export const db = new JobFlowDB();
