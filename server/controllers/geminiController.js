const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
console.log("API Key Status:", apiKey ? `Loaded (Starts with ${apiKey.substring(0, 4)}...)` : "MISSING");
const genAI = new GoogleGenerativeAI(apiKey);

const handleGenericPrompt = async (req, res) => {
    const { prompt, model, config } = req.body;
    
    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }

    try {
        const modelName = model || 'gemini-1.5-flash-latest';
        const generativeModel = genAI.getGenerativeModel({ model: modelName });
        const result = await generativeModel.generateContent(prompt, config);
        const response = await result.response;
        const text = response.text();
        res.json({ text });
    } catch (error) {
        console.error('Error calling Gemini API:', error);
        res.status(500).json({ error: 'Failed to call Gemini API' });
    }
};

const parseResume = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded.' });
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

        const fileData = {
            mimeType: req.file.mimetype,
            data: req.file.buffer.toString('base64')
        };

        const prompt = `
            Analyze the attached resume document and extract the user's professional profile information.
            Format the output as a single JSON object that conforms to the UserProfile type.

            The JSON object should include the following fields if found in the document:
            - name (string)
            - title (string)
            - industry (string)
            - email (string)
            - phone (string)
            - location (string)
            - linkedin (string)
            - skills (array of strings)
            - experienceBlocks (an array of objects, each with:
                - role (string)
                - company (string)
                - location (string)
                - period (string)
                - summary (string: A brief 1-2 sentence overview of the role or company mission)
                - responsibilities (string: A bulleted list of day-to-day duties and tasks)
                - content (string: A bulleted list of quantifiable ACHIEVEMENTS and IMPACT only. Do not include routine duties here.)
            )
            - educationBlocks (an array of objects, each with:
                - institution (string)
                - degree (string)
                - fieldOfStudy (string)
                - period (string, e.g., "2018 - 2022" or "Graduated 2022")
                - location (string)
                - gpa (string, optional)
                - notes (string, optional, e.g., "Dean's List, Relevant Coursework")
            )
            - certifications (an array of objects, each with:
                - name (string)
                - issuingOrganization (string)
                - issueDate (string, YYYY-MM-DD)
                - expirationDate (string, YYYY-MM-DD, optional)
                - credentialID (string, optional)
                - credentialURL (string, optional)
            )
            - projects (an array of objects, each with:
                - name (string)
                - role (string, e.g., "Lead Developer")
                - period (string)
                - description (string)
                - technologies (array of strings)
                - link (string, optional)
            )
            - references (an array of objects, each with:
                - name (string)
                - title (string)
                - company (string)
                - email (string, optional)
                - phone (string, optional)
                - relationship (string, e.g., "Former Manager")
            )

            Pay close attention to separating 'responsibilities' (what they did) from 'content' (what they achieved).
            If a field is not found, omit it from the JSON object.
            Return ONLY the JSON object, with no surrounding text or markdown.
        `;

        const result = await model.generateContent([prompt, { inlineData: fileData }]);
        const response = await result.response;
        const text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        
        try {
            const parsedJson = JSON.parse(text);
            res.json(parsedJson);
        } catch (parseError) {
            console.error('JSON parsing error:', parseError);
            console.error('Raw response text:', text);
            res.status(500).json({ error: 'Failed to parse AI response as JSON. The resume may not be valid or the AI could not extract the information properly.' });
        }

    } catch (error) {
        console.error('Error parsing resume with Gemini API:', error);
        // Log deeper details if available
        if (error.response) {
            console.error('Gemini API Response Error:', error.response);
        }
        res.status(500).json({ error: 'Failed to parse resume. Please check your API key and try again.' });
    }
};


module.exports = {
  handleGenericPrompt,
  parseResume,
};
