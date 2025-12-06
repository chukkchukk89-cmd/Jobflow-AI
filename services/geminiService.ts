import { Job, UserProfile, SearchAgent, ResumeStructure, FormField, LearningInsight, JobStatus, Achievement, CoverLetterStyle, LearnedPattern, StructuredAchievement, VerificationConfig, FactRecord, KnowledgeVaultItem } from "../types";
import { db } from './db';

const PROXY_URL = '/api/gemini';

/**
 * Helper function to call the backend proxy.
 */
const callProxy = async (prompt: any, model: string = 'gemini-2.5-flash', config: any = {}): Promise<any> => {
  try {
    const response = await fetch(PROXY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, model, config }),
    });

    if (!response.ok) {
      const errorBody = await response.json();
      throw new Error(`Proxy request failed: ${errorBody.error || response.statusText}`);
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Error calling backend proxy:", error);
    throw error;
  }
};

/**
 * Uses the Gemini API's built-in Google Search tool to find and parse job listings.
 * This replaces the old two-step process of searching then parsing.
 */
export const findAndParseJobs = async (agent: SearchAgent, existingJobUrls: string[]): Promise<Job[]> => {
    const query = `
        Find job listings for a ${agent.role} position.
        Location: ${agent.location}.
        Remote: ${agent.remote}.
        Salary requirements: ${agent.salary || 'Not specified'}.
        Desired industry/field: ${agent.field?.join(', ') || 'Any'}.
        Desired company vibe: ${agent.vibe?.join(', ') || 'Any'}.
        
        Search on major job boards like LinkedIn, Indeed, Glassdoor, and also niche boards like WeWorkRemotely if applicable.
        Exclude jobs that are already in this list of URLs: ${JSON.stringify(existingJobUrls)}.
        Return a JSON array of up to 10 job objects.
    `;

    const prompt = `
        You are an expert job search agent. Your task is to find and parse job listings based on the following query:
        "${query}"

        1. Perform a Google search for relevant job postings.
        2. From the search results, browse the top, most promising links.
        3. For each page you browse, extract the job details.
        4. Synthesize the findings into a JSON array of Job objects. Each object must have: 'id' (a new random UUID), 'title', 'company', 'location', 'description', 'url', and optionally 'salary' and 'postedDate'.
        5. Set the 'status' field for each job to 'DISCOVERED'.
        6. Set the 'source' to the domain you found the job on (e.g., 'linkedin.com').
        7. Return ONLY the raw JSON array. Do not include any other text, markdown, or explanations.
    `;

    try {
        // This config tells the Gemini API to use its internal search tool.
        const toolConfig = {
            tools: [{
                'google_search': {},
            }],
            // The Gemini API doesn't have a direct equivalent of responseMimeType for the Node.js SDK in this way.
            // Instead, we instruct the model to return JSON in the prompt and parse it ourselves.
        };

        const responseText = await callProxy(prompt, 'gemini-2.5-flash', toolConfig);
        
        // Clean the response to ensure it's valid JSON
        const jsonString = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        
        const rawJobs = JSON.parse(jsonString || "[]");

        return rawJobs.map((j: any) => ({
            ...j,
            id: crypto.randomUUID(),
            status: JobStatus.DISCOVERED,
            tags: ['New'],
        }));

    } catch (e) {
        console.error("Failed to find and parse jobs:", e);
        return [];
    }
};


export const analyzeJobMatch = async (job: Job, profile: UserProfile): Promise<Job> => {
  const analysisPrompt = `
     Deeply analyze this job description against the candidate's profile.
     
     Job: ${job.title} at ${job.company}
     Description: ${job.description}
     
     Candidate: ${profile.title}, Skills: ${profile.skills.join(', ')}

     Tasks:
     1. Determine Role Archetype (e.g. "Hunter Sales", "Pixel-Perfect Eng").
     2. Analyze Corporate Culture/Tone (e.g. "Amazonian", "Startup Chaos").
     3. Extract Implied Competencies (Soft skills not explicitly listed).
     4. Identify Behavioral Mirroring targets (Adjectives/Values to mimic).
     5. Categorize ATS Keywords into Required, Preferred, Nice-to-have, and Missing Critical.
     6. Detect Red Flags (Scam, Low Detail).
     7. Provide a Match Score (0-100).
     Return a single JSON object with keys for each task.
  `;

  const responseText = await callProxy(analysisPrompt, 'gemini-2.5-flash', { response_mime_type: "application/json" });
  const analysisData = JSON.parse(responseText || "{}");

  return {
      ...job,
      matchScore: analysisData.matchScore,
      tags: [...(job.tags || []), ...(analysisData.tags || [])],
      semanticAnalysis: {
          roleArchetype: analysisData.roleArchetype,
          impliedCompetencies: analysisData.impliedCompetencies,
          cultureTone: analysisData.cultureTone,
          toneInstructions: analysisData.toneInstructions,
          linguisticMirroring: analysisData.linguisticMirroring,
          companyDNA: analysisData.companyDNA,
          atsHeuristics: analysisData.atsHeuristics
      },
      atsAnalysis: {
          missingKeywords: analysisData.atsHeuristics?.missingCritical || [],
          foundKeywords: analysisData.atsHeuristics?.required || [],
          score: analysisData.matchScore // approximating ATS score with match score for now
      },
      analysis: {
          pros: analysisData.pros,
          cons: analysisData.cons,
          missingSkills: analysisData.atsHeuristics?.missingCritical || [],
          strategy: analysisData.strategy
      }
  };
};

export const predictScreeningQuestions = async (jobDescription: string): Promise<string[]> => {
    const prompt = `
        Analyze this job description and predict 5-7 specific screening questions the candidate might be asked during the application process.
        Include standard ones (Salary, Visa) and role-specific ones (Years of exp in X).
        
        Job Description: "${jobDescription.substring(0, 5000)}"
        
        Return strictly a JSON array of strings.
    `;
    
    const responseText = await callProxy(prompt, 'gemini-2.5-flash', { response_mime_type: "application/json" });
    return JSON.parse(responseText || "[]");
};

export const generateFormResponses = async (questions: string[], profile: UserProfile, job: Job): Promise<FormField[]> => {
    const prompt = `
        You are an intelligent Auto-Fill Agent. Answer these screening questions based on the user's profile and the specific job context.
        
        User Profile: ${JSON.stringify(profile)}
        Job Context: ${JSON.stringify(job.semanticAnalysis)}
        Salary Preferences: ${JSON.stringify(profile.screeningPreferences)}
        
        Questions: ${JSON.stringify(questions)}
        
        STRATEGY RULES:
        1. Salary: If strategy is "market_aligned" and job budget > user ask, increase user ask. If "aggressive", go top of range.
        2. Culture: Use the "Linguistic Mirroring" data to phrase open-ended answers.
        3. Truth: Do not lie about hard facts (Visa, Years of Exp).
        
        Return JSON array of FormField objects.
    `;
    
    const responseText = await callProxy(prompt, 'gemini-2.5-flash', { response_mime_type: "application/json" });
    const raw = JSON.parse(responseText || "[]");
    return raw.map((r: any, i: number) => ({ ...r, id: `q_${i}` }));
};

export const generateLearningInsights = async (jobs: Job[], profile: UserProfile): Promise<LearningInsight> => {
    const appliedJobs = jobs.filter(j => j.status === JobStatus.APPLIED || j.status === JobStatus.INTERVIEW || j.status === JobStatus.OFFER);
    const successJobs = jobs.filter(j => j.status === JobStatus.INTERVIEW || j.status === JobStatus.OFFER);
    
    const prompt = `
        Analyze this job hunt data.
        Total Applied: ${appliedJobs.length}
        Successes (Interview/Offer): ${successJobs.length}
        
        Success Job Details: ${JSON.stringify(successJobs.map(j => ({ title: j.title, source: j.source, time: j.postedDate, archetype: j.semanticAnalysis?.roleArchetype })))}
        
        Task:
        1. Identify Skill Gaps (What skills are missing in rejected jobs?).
        2. Analyze Resume Performance.
        3. Detect Behavioral Trends.
        4. Calculate Optimization Strategy (Best time, source, etc).
        Return a single JSON object with keys for each task.
    `;
    
    const responseText = await callProxy(prompt, 'gemini-2.5-flash', { response_mime_type: "application/json" });
    return JSON.parse(responseText || "{}");
};


// --- New AI Pipeline Functions (Step 6) ---

export const extractFactsFromVaultItem = async (item: KnowledgeVaultItem): Promise<FactRecord[]> => {
  const prompt = `
    Persona: You are a meticulous data extractor. Your only job is to find literal facts.
    TASK: Extract literal actions, tools, metrics, and contexts from the INPUT_TEXT.
    CONSTRAINTS:
      - Do NOT infer or generalize.
      - If a numeric metric does not exist, the metrics array must be empty.
      - Set confidence to 95 for literal extractions, 70 if you must make a minor inference.
    INPUT_TEXT: "${item.rawText}"
    OUTPUT_JSON_SCHEMA: { "type": "array", "items": { "type": "object", "properties": { "actions": { "type": "array", "items": { "type": "string" } }, "tools": { "type": "array", "items": { "type": "string" } }, "metrics": { "type": "array", "items": { "type": "string" } }, "contexts": { "type": "array", "items": { "type": "string" } }, "confidence": { "type": "number" } } } }
    
    Return JSON only.
  `;
  try {
    const responseText = await callProxy(prompt, 'gemini-2.5-flash', { response_mime_type: "application/json" });
    const results = JSON.parse(responseText || "[]");
    return results.map((r: any) => ({
      ...r,
      vaultId: item.id,
      originalText: item.rawText,
    }));
  } catch (e) {
    console.error("Fact extraction failed for item " + item.id, e);
    return [];
  }
};

export const retrieveRelevantFacts = async (jobText: string, k: number = 15): Promise<FactRecord[]> => {
  console.log("Retrieving relevant facts with keyword search...");
  
  // 1. Tokenize and clean job text to get keywords
  const jobKeywords = jobText
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 3); // Simple stop-word filter

  const uniqueKeywords = [...new Set(jobKeywords)];

  // 2. Get all fact records from the database
  const allFacts = await db.factRecords.toArray();
  if (allFacts.length === 0) {
    return [];
  }

  // 3. Score facts based on keyword matches
  const scoredFacts = allFacts.map(fact => {
    let score = 0;
    const factText = fact.originalText.toLowerCase();
    uniqueKeywords.forEach(keyword => {
      if (factText.includes(keyword)) {
        score++;
      }
    });
    return { ...fact, score };
  });

  // 4. Sort by score and return the top K
  const relevantFacts = scoredFacts
    .filter(fact => fact.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  
  console.log(`Found ${relevantFacts.length} relevant facts out of ${allFacts.length} total.`);
  return relevantFacts;
};

export const assembleResumeVariant = async (userProfile: UserProfile, job: Job, styleToken: string): Promise<any> => {
  const prompt = `
    You are a world-class Resume Strategist and Ghostwriter.
    YOUR GOAL: Create the single most effective resume variant for the specific Job Description provided, mining the User's FULL history for the most relevant evidence.

    ---------------------------------------------------------
    TARGET JOB:
    Title: ${job.title}
    Company: ${job.company}
    Description: ${job.description}
    
    ---------------------------------------------------------
    USER PROFILE (SOURCE MATERIAL):
    
    Name: ${userProfile.name}
    Title: ${userProfile.title}
    Summary: ${userProfile.experienceBlocks[0]?.summary || ''} (Use as a base, but tailor it)
    
    SKILLS: ${userProfile.skills.join(', ')}
    
    EXPERIENCE HISTORY:
    ${userProfile.experienceBlocks.map(b => `
      - Role: ${b.role} at ${b.company} (${b.period})
      - Context: ${b.summary || 'N/A'}
      - Responsibilities: ${b.responsibilities || 'N/A'}
      - Achievements: ${b.content}
    `).join('\n')}
    
    PROJECTS:
    ${userProfile.projects?.map(p => `
      - ${p.name} (${p.role}): ${p.description}. Tech: ${p.technologies.join(', ')}
    `).join('\n') || 'None'}
    
    EDUCATION:
    ${userProfile.educationBlocks?.map(e => `
      - ${e.degree} in ${e.fieldOfStudy} at ${e.institution}. Notes: ${e.notes}
    `).join('\n') || 'None'}
    
    CERTIFICATIONS:
    ${userProfile.certifications?.map(c => `
      - ${c.name} (${c.issuingOrganization})
    `).join('\n') || 'None'}

    ---------------------------------------------------------
    STRATEGY INSTRUCTIONS:
    1. **Analyze the Target Job:** Identify the top 3-5 required skills and the "vibe" (e.g., fast-paced, corporate, innovative).
    2. **Select & Prioritize:** Choose the experience blocks and projects that best prove the user can do THIS job. You do NOT need to use everything.
    3. **Reframing:** Rewrite the "Achievements" bullets to use keywords from the Job Description. If the job asks for "Leadership" and the user has "Managed", change "Managed" to "Led".
    4. **Narrative:** Write a 3-sentence Professional Summary that bridges the user's past to this specific role.
    5. **Output:** Return a JSON object matching the schema below.

    OUTPUT_JSON_SCHEMA: { 
      "variants": [
        { 
          "variant_id": "v1_targeted", 
          "summary": "Tailored summary...", 
          "selectedExperience": [ 
            { "id": "original_block_id", "role": "...", "company": "...", "period": "...", "content": "Rewritten achievements bullets..." } 
          ],
          "skills": ["Selected relevant skills..."],
          "reframingRationale": "Brief explanation of why you chose this angle." 
        }
      ] 
    }
    
    Return JSON only.
  `;
  const responseText = await callProxy(prompt, 'gemini-2.5-flash', { response_mime_type: "application/json" });
  return JSON.parse(responseText || "{}");
};

export const verifyBullet = async (bullet: { text: string; source_ids: number[] }, sourceFacts: FactRecord[]): Promise<{ is_grounded: boolean; missing_elements: string[]; hallucinated_elements: string[] }> => {
  const relevantFacts = sourceFacts.filter(f => bullet.source_ids.includes(f.id!));
  const prompt = `
    Persona: You are a meticulous fact-checker.
    TASK: Compare the BULLET text against the SOURCE_FACTS.
    BULLET: "${bullet.text}"
    SOURCE_FACTS: ${JSON.stringify(relevantFacts.map(f => f.originalText))}
    RULES: Return a JSON object indicating if the bullet is grounded. 'is_grounded' is false if the bullet contains any information, especially numbers or specific outcomes, not present in the source facts.
    OUTPUT_JSON_SCHEMA: { "type": "object", "properties": { "is_grounded": { "type": "boolean" }, "missing_elements": { "type": "array", "items": { "type": "string" } }, "hallucinated_elements": { "type": "array", "items": { "type": "string" } } } }
    
    Do not explain. Return only the JSON.
  `;

  try {
    const responseText = await callProxy(prompt, 'gemini-2.5-flash', { response_mime_type: "application/json", temperature: 0.0 });
    return JSON.parse(responseText);
  } catch (e) {
    console.error("Verification failed", e);
    return { is_grounded: false, missing_elements: ["Verification API call failed"], hallucinated_elements: [] };
  }
};

export const autoFixBullet = async (bullet: { text: string; source_ids: number[] }, sourceFacts: FactRecord[], hallucinated_elements: string[]): Promise<string | null> => {
  const relevantFacts = sourceFacts.filter(f => bullet.source_ids.includes(f.id!));
  const prompt = `
    Persona: You are a precise editor.
    TASK: Rewrite the BULLET to remove hallucinations and numbers not present in the sources. Use ONLY the SOURCE_FACTS.
    BULLET: "${bullet.text}"
    SOURCE_FACTS: ${JSON.stringify(relevantFacts.map(f => f.originalText))}
    HALLUCINATED_ELEMENTS: ${JSON.stringify(hallucinated_elements)}
    RULES:
      - The rewritten bullet must be factually identical to the source facts.
      - Output only the corrected bullet text, with no preamble or explanation.
  `;

  try {
    const responseText = await callProxy(prompt, 'gemini-2.5-flash', { temperature: 0.2 });
    return responseText.trim();
  } catch (e) {
    console.error("Auto-fix failed", e);
    return null;
  }
};

export const generateAchievements = async (role: string, company: string, responsibilities?: string, summary?: string): Promise<string> => {
  const prompt = `
    You are a professional resume writer.
    TASK: Generate 3-4 concise, impactful achievement bullet points for a resume.
    ROLE: "${role}"
    COMPANY: "${company}"
    ${summary ? `CONTEXT/SUMMARY: "${summary}"` : ''}
    ${responsibilities ? `CORE RESPONSIBILITIES: "${responsibilities}"` : ''}
    
    RULES:
    - Each bullet point should start with an action verb.
    - Focus on quantifiable results or significant contributions.
    - Keep each bullet point to a single sentence.
    - Use the provided CONTEXT and RESPONSIBILITIES to infer potential high-impact outcomes (e.g., if responsible for "cloud migration", an achievement could be "Reduced hosting costs by 20%...").
    - Return the bullet points as a single string, with each bullet point prefixed with '• '.
    
    EXAMPLE:
    • Led the migration of a legacy monolith to a micro-frontend architecture, improving deployment speed by 40%.
    • Mentored 3 junior developers and established code quality standards.
    • Optimized core web vitals resulting in a 25% increase in conversion rate.
  `;
  try {
    const responseText = await callProxy(prompt, 'gemini-1.5-flash', { temperature: 0.7 });
    return responseText.trim();
  } catch (e) {
    console.error("Achievement generation failed", e);
    return "• Failed to generate achievements.";
  }
};

export const suggestSkills = async (profile: UserProfile): Promise<string[]> => {
  const experienceSummary = profile.experienceBlocks.map(exp => 
    `${exp.role} at ${exp.company} (${exp.period}): ${exp.summary || ''} ${exp.content}`
  ).join('\n');

  const educationSummary = profile.educationBlocks?.map(edu =>
    `${edu.degree} in ${edu.fieldOfStudy} from ${edu.institution} (${edu.period})`
  ).join('\n') || '';

  const certificationsSummary = profile.certifications?.map(cert =>
    `${cert.name} from ${cert.issuingOrganization}`
  ).join('\n') || '';

  const prompt = `
    You are an expert career coach and AI. Based on the following user profile, suggest a list of relevant technical and soft skills.
    
    User Profile:
    Name: ${profile.name}
    Title: ${profile.title}
    Industry: ${profile.industry}
    
    Experience:
    ${experienceSummary}
    
    Education:
    ${educationSummary}

    Certifications:
    ${certificationsSummary}

    Existing Skills: ${profile.skills.join(', ')}

    Rules:
    - Suggest 10-15 relevant skills in total.
    - Prioritize skills implied by their experience, education, and certifications.
    - Include both hard (technical) and soft (interpersonal) skills.
    - Do NOT suggest skills already listed in "Existing Skills".
    - Return strictly a JSON array of strings, where each string is a suggested skill.
    - Example: ["JavaScript", "React", "Cloud Computing", "Leadership", "Agile Methodologies"]
  `;

  try {
    const responseText = await callProxy(prompt, 'gemini-1.5-flash', { response_mime_type: "application/json" });
    const suggestedSkills = JSON.parse(responseText || "[]");
    // Ensure unique skills that are not already in the profile
    const existingSkillsLower = new Set(profile.skills.map(s => s.toLowerCase()));
    return suggestedSkills.filter((s: string) => !existingSkillsLower.has(s.toLowerCase()));
  } catch (e) {
    console.error("Skill suggestion failed", e);
    return [];
  }
};

/**
 * Placeholder for a function that would analyze a successful job application
 * and evolve the user's profile based on what worked.
 */
export const trainOnJobSuccess = async (job: Job, profile: UserProfile): Promise<UserProfile> => {
    console.log("Placeholder: trainOnJobSuccess called for job:", job.title);
    // In a real implementation, this would call the Gemini API to analyze the job
    // and the resume that was used, identify key success factors, and update
    // the profile.adaptiveLearning object.
    return profile; // Return unmodified profile for now
};

/**
 * Background process to ensure all knowledge vault items and experience blocks
 * have cached embeddings. This is a placeholder.
 */
export const processProfileKnowledge = async (profile: UserProfile): Promise<UserProfile> => {
    console.log("processProfileKnowledge: Placeholder function. Real implementation would require a dedicated embedding proxy endpoint.");
    // In a real implementation, this would iterate through profile.knowledgeVault
    // and profile.experienceBlocks, generate embeddings for items that don't have them,
    // and return the updated profile.
    return profile;
};