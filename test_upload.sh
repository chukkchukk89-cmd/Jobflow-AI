#!/bin/bash
# Create a dummy text file pretending to be a resume
echo "John Doe Resume. Skills: React, Node.js" > dummy_resume.txt

# Try to upload it to the backend directly
echo "Testing Direct Backend Upload..."
curl -v -F "resume=@dummy_resume.txt" http://localhost:3001/api/profile/upload-resume

# Clean up
rm dummy_resume.txt