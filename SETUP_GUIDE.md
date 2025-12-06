# JobFlow AI - Setup & Running Guide

## Changes Made

### 1. Search Agent Creator - Experience Level Filter
- Added **Experience Level** field to Search Agents with professional terminology:
  - **Early-Career**: Building foundational skills & impact
  - **Intermediate**: Proven expertise & contribution
  - **Experienced**: Advanced technical depth & leadership
  - **Leadership**: Strategic direction & team impact
- Removed redundant "Agent Name" field - agents now use their role as the name
- Updated UI with button-based selector for easy experience level filtering

### 2. Resume Upload & Parsing
- Improved error handling for resume parsing failures
- Added helpful error messages that specifically indicate if the backend server is not running
- Enhanced error logging on the server side to help debug parsing issues
- Fixed JSON parsing error handling in the Gemini API integration

## Running the Application

### 1. Start the Backend Server
```bash
cd server
npm install  # (if not already done)
npm start
```
The server will run on `http://localhost:3001`

**Required environment variables in `server/.env`:**
```
GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Start the Frontend (in another terminal)
```bash
npm install  # (if not already done)
npm run dev
```
The frontend will run on `http://localhost:3000`

### 3. Test Resume Upload
1. Navigate to the "My Profile" tab
2. Go to the profile upload section
3. Drag & drop or select a resume (PDF, DOCX, TXT)
4. The AI will analyze and auto-fill your profile

**If you see "Connection failed" error:**
- Make sure the backend server is running (`npm start` in the `server` directory)
- Check that port 3001 is available and not blocked
- Ensure `GEMINI_API_KEY` is set in `server/.env`

## New Features in Search Agents

When creating a new search agent, you can now:
1. **Set the Role** - e.g., "Senior Frontend Developer"
2. **Choose Experience Level** - Select one of the four professional levels
3. **Set Location** - Where you want to work
4. **Configure Salary Range** - Expected compensation
5. **Add Industry Fields** - Target specific industries (FinTech, HealthTech, etc.)
6. **Set Company Vibe** - Startup, corporate, fast-paced, etc.
7. **Enable Remote** - Whether you want remote opportunities
8. **Activate/Deactivate** - Toggle the agent on/off

## File Structure
```
jobflow-ai/
├── components/profile/SearchAgentsTab.tsx    # Search agent UI (updated)
├── components/profile/ProfileUploader.tsx    # Resume uploader (improved error handling)
├── types.ts                                   # Updated SearchAgent & ExperienceLevel types
├── server/
│   ├── index.js                              # Express server setup
│   ├── controllers/geminiController.js       # Resume parsing logic (improved)
│   ├── routes/api.js                         # API routes
│   └── package.json                          # Added start script
```

## Tests
All 20 tests pass, including:
- Profile component tests
- Experience Tab tests
- Add/remove experience block functionality
- Multiple block management

Run tests with:
```bash
npm test
```
