// Utility functions for authentication and data processing

import { students, faculty, classFacultySubjectMapping, classes, feedbackSubmissions, saveFeedbackSubmissions } from '@/data/mockData';

// Validate email format and determine user role
export const authenticateUser = (email) => {
  const lowerEmail = email.toLowerCase().trim();
  
  // Check if student
  const student = students.find(s => s.email === lowerEmail);
  if (student) {
    return { 
      role: 'student', 
      email: lowerEmail, 
      name: student.name,
      class_id: student.class_id 
    };
  }
  
  // Check if faculty
  const facultyMember = faculty.find(f => f.email === lowerEmail);
  if (facultyMember) {
    return { 
      role: 'faculty', 
      email: lowerEmail, 
      name: facultyMember.name 
    };
  }
  
  return null;
};

// Get class information by class_id
export const getClassInfo = (class_id) => {
  return classes.find(c => c.id === class_id);
};

// Get feedback forms for a student
export const getStudentFeedbackForms = (class_id, student_email) => {
  // Get all subjects mapped to this class
  const mappings = classFacultySubjectMapping.filter(m => m.class_id === class_id);
  
  // For each subject, check if feedback is already submitted
  return mappings.map(mapping => {
    const facultyMember = faculty.find(f => f.email === mapping.faculty_email);
    const isSubmitted = feedbackSubmissions.some(
      fs => fs.student_email === student_email && 
            fs.subject === mapping.subject && 
            fs.class_id === class_id
    );
    
    return {
      class_id: mapping.class_id,
      subject: mapping.subject,
      faculty_name: facultyMember ? facultyMember.name : 'Unknown',
      faculty_email: mapping.faculty_email,
      is_submitted: isSubmitted
    };
  });
};

// Submit feedback
export const submitFeedback = (feedbackData) => {
  const { student_email, class_id, subject, faculty_email, ratings, comment } = feedbackData;
  
  // Check if already submitted
  const alreadySubmitted = feedbackSubmissions.some(
    fs => fs.student_email === student_email && 
          fs.subject === subject && 
          fs.class_id === class_id
  );
  
  if (alreadySubmitted) {
    return { success: false, message: 'Feedback already submitted' };
  }
  
  // Add submission
  feedbackSubmissions.push({
    student_email,
    class_id,
    subject,
    faculty_email,
    ratings,
    comment: comment || '',
    timestamp: new Date().toISOString()
  });
  
  return { success: true, message: 'Feedback submitted successfully' };
};

// Get classes and subjects assigned to a faculty member
export const getFacultyAssignments = (faculty_email) => {
  const assignments = classFacultySubjectMapping.filter(m => m.faculty_email === faculty_email);
  
  return assignments.map(assignment => {
    const classInfo = getClassInfo(assignment.class_id);
    return {
      class_id: assignment.class_id,
      class_name: classInfo ? classInfo.name : 'Unknown Class',
      subject: assignment.subject
    };
  });
};

// Get feedback report for a specific class-subject pair
export const getFeedbackReport = (class_id, subject, faculty_email) => {
  // Get all feedbacks for this class-subject-faculty combination
  const relevantFeedbacks = feedbackSubmissions.filter(
    fs => fs.class_id === class_id && 
          fs.subject === subject && 
          fs.faculty_email === faculty_email
  );
  
  // Get total students in this class
  const totalStudents = students.filter(s => s.class_id === class_id).length;
  const submittedCount = relevantFeedbacks.length;
  const responseRate = totalStudents > 0 ? (submittedCount / totalStudents) * 100 : 0;
  
  // Calculate average ratings per criterion
  const criteriaCount = 6;
  const averageRatings = [];
  
  for (let i = 0; i < criteriaCount; i++) {
    if (relevantFeedbacks.length > 0) {
      const sum = relevantFeedbacks.reduce((acc, fb) => acc + fb.ratings[i], 0);
      averageRatings.push(parseFloat((sum / relevantFeedbacks.length).toFixed(2)));
    } else {
      averageRatings.push(0);
    }
  }
  
  // Get anonymous comments (randomize order)
  const comments = relevantFeedbacks
    .filter(fb => fb.comment && fb.comment.trim() !== '')
    .map(fb => fb.comment)
    .sort(() => Math.random() - 0.5); // Randomize order
  
  return {
    class_id,
    subject,
    total_students: totalStudents,
    submitted_count: submittedCount,
    response_rate: parseFloat(responseRate.toFixed(2)),
    average_ratings: averageRatings,
    comments
  };
};

// Local storage utilities for session management
export const saveSession = (userData) => {
  localStorage.setItem('feedloop_session', JSON.stringify(userData));
};

export const getSession = () => {
  const session = localStorage.getItem('feedloop_session');
  return session ? JSON.parse(session) : null;
};

export const clearSession = () => {
  localStorage.removeItem('feedloop_session');
};
