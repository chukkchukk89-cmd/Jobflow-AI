import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, Link } from '@react-pdf/renderer';
import { ResumeStructure } from '../../types';

// Register a font for broader character support and consistent styling
// You can replace this with a custom font if desired
Font.register({ family: 'Roboto', src: 'https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxK.ttf' });
Font.register({ family: 'Roboto-Bold', src: 'https://fonts.gstatic.com/s/roboto/v27/KFOlCnqEu92Fr1MmWUlfChc4EsA.ttf' });

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Roboto',
    padding: 30,
    fontSize: 10,
    color: '#333',
  },
  section: {
    marginBottom: 10,
  },
  h1: {
    fontFamily: 'Roboto-Bold',
    fontSize: 24,
    marginBottom: 5,
    color: '#222',
  },
  h2: {
    fontFamily: 'Roboto-Bold',
    fontSize: 14,
    marginBottom: 5,
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 2,
    color: '#444',
  },
  h3: {
    fontFamily: 'Roboto-Bold',
    fontSize: 12,
    marginBottom: 2,
    color: '#555',
  },
  text: {
    fontSize: 10,
    marginBottom: 2,
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
  },
  bullet: {
    marginLeft: 10,
    marginBottom: 2,
  },
  // Flex layout for experience/education entries to align period to the right
  flexBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 2,
  },
  contactInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  contactItem: {
    fontSize: 9,
    color: '#666',
    marginRight: 10,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
  },
  skillPill: {
    backgroundColor: '#eee',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 3,
    marginRight: 5,
    marginBottom: 5,
    fontSize: 8,
  },
});

interface ResumePDFProps {
  resumeData: ResumeStructure;
  profileData: UserProfile; // Need full profile for contact info, skills, education, etc.
}

const ResumePDF: React.FC<ResumePDFProps> = ({ resumeData, profileData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header - Name and Contact Info */}
      <View style={styles.section}>
        <Text style={styles.h1}>{profileData.name}</Text>
        <View style={styles.contactInfo}>
          <Text style={styles.contactItem}>{profileData.phone}</Text>
          <Text style={styles.contactItem}>{profileData.email}</Text>
          <Text style={styles.contactItem}>{profileData.location}</Text>
          {profileData.linkedin && <Link src={profileData.linkedin} style={styles.link}>LinkedIn</Link>}
        </View>
      </View>

      {/* Summary */}
      {resumeData.summary && (
        <View style={styles.section}>
          <Text style={styles.h2}>Summary</Text>
          <Text style={styles.text}>{resumeData.summary}</Text>
        </View>
      )}

      {/* Skills */}
      {profileData.skills && profileData.skills.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.h2}>Skills</Text>
          <View style={styles.skillsContainer}>
            {profileData.skills.map((skill, index) => (
              <Text key={index} style={styles.skillPill}>{skill}</Text>
            ))}
          </View>
        </View>
      )}

      {/* Experience */}
      {resumeData.selectedExperience && resumeData.selectedExperience.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.h2}>Experience</Text>
          {resumeData.selectedExperience.map((exp, index) => (
            <View key={index} style={styles.section}>
              <View style={styles.flexBetween}>
                <Text style={styles.h3}>{exp.role} at {exp.company}</Text>
                <Text style={styles.text}>{exp.period}</Text>
              </View>
              {exp.summary && <Text style={styles.text}>{exp.summary}</Text>}
              {exp.responsibilities && (
                <View>
                  <Text style={{ ...styles.text, fontFamily: 'Roboto-Bold' }}>Responsibilities:</Text>
                  {exp.responsibilities.split('\n').map((line, i) => (
                    line.trim() && <Text key={i} style={styles.bullet}>• {line.trim()}</Text>
                  ))}
                </View>
              )}
              {exp.content && ( // Content is now Achievements
                <View>
                  <Text style={{ ...styles.text, fontFamily: 'Roboto-Bold', marginTop: 5 }}>Achievements:</Text>
                  {exp.content.split('\n').map((line, i) => (
                    line.trim() && <Text key={i} style={styles.bullet}>• {line.trim()}</Text>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Projects - only featured ones */}
      {profileData.projects && profileData.projects.filter(p => p.featured).length > 0 && (
        <View style={styles.section}>
          <Text style={styles.h2}>Projects</Text>
          {profileData.projects.filter(p => p.featured).map((proj, index) => (
            <View key={index} style={styles.section}>
              <View style={styles.flexBetween}>
                <Text style={styles.h3}>{proj.name} ({proj.role})</Text>
                <Text style={styles.text}>{proj.period}</Text>
              </View>
              <Text style={styles.text}>{proj.description}</Text>
              {proj.technologies.length > 0 && <Text style={styles.text}>Tech: {proj.technologies.join(', ')}</Text>}
              {proj.link && <Link src={proj.link} style={styles.link}>Link</Link>}
            </View>
          ))}
        </View>
      )}

      {/* Education */}
      {profileData.educationBlocks && profileData.educationBlocks.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.h2}>Education</Text>
          {profileData.educationBlocks.map((edu, index) => (
            <View key={index} style={styles.section}>
              <View style={styles.flexBetween}>
                <Text style={styles.h3}>{edu.degree} in {edu.fieldOfStudy}</Text>
                <Text style={styles.text}>{edu.period}</Text>
              </View>
              <Text style={styles.text}>{edu.institution}, {edu.location}</Text>
              {edu.gpa && <Text style={styles.text}>GPA: {edu.gpa}</Text>}
              {edu.notes && <Text style={styles.text}>Notes: {edu.notes}</Text>}
            </View>
          ))}
        </View>
      )}

      {/* Certifications */}
      {profileData.certifications && profileData.certifications.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.h2}>Certifications</Text>
          {profileData.certifications.map((cert, index) => (
            <View key={index} style={styles.section}>
              <View style={styles.flexBetween}>
                <Text style={styles.h3}>{cert.name}</Text>
                <Text style={styles.text}>{cert.issuingOrganization} ({cert.issueDate})</Text>
              </View>
              {cert.credentialID && <Text style={styles.text}>Credential ID: {cert.credentialID}</Text>}
              {cert.credentialURL && <Link src={cert.credentialURL} style={styles.link}>Credential</Link>}
            </View>
          ))}
        </View>
      )}
    </Page>
  </Document>
);

export default ResumePDF;
