// Mock Data for FeedLoop v2 - Class-Based College Feedback System

// Classes in the system
export const classes = [
  { id: 'cs3a', name: 'CS 3rd Year Section A', branch: 'cs', year: '3' },
  { id: 'cs3b', name: 'CS 3rd Year Section B', branch: 'cs', year: '3' },
  { id: 'ec2a', name: 'EC 2nd Year Section A', branch: 'ec', year: '2' }
];

// Feedback criteria (same for all subjects)
export const feedbackCriteria = [
  'Subject Knowledge and Expertise',
  'Clarity of Explanation',
  'Engagement and Teaching Methods',
  'Availability and Approachability',
  'Assessment Fairness',
  'Overall Teaching Effectiveness'
];

// Students data - email format: firstnamebranchyear@college.ac.in
export const students = [
  // CS 3rd Year Section A
  { email: 'rahulcs3@college.ac.in', name: 'Rahul Kumar', class_id: 'cs3a' },
  { email: 'priyacs3@college.ac.in', name: 'Priya Sharma', class_id: 'cs3a' },
  { email: 'anilcs3@college.ac.in', name: 'Anil Verma', class_id: 'cs3a' },
  { email: 'neetacs3@college.ac.in', name: 'Neeta Singh', class_id: 'cs3a' },
  { email: 'vikascs3@college.ac.in', name: 'Vikas Gupta', class_id: 'cs3a' },
  { email: 'poojacs3@college.ac.in', name: 'Pooja Reddy', class_id: 'cs3a' },
  { email: 'rajeshcs3@college.ac.in', name: 'Rajesh Patel', class_id: 'cs3a' },
  { email: 'kavitacs3@college.ac.in', name: 'Kavita Desai', class_id: 'cs3a' },
  { email: 'amitcs3@college.ac.in', name: 'Amit Shah', class_id: 'cs3a' },
  { email: 'sunithacs3@college.ac.in', name: 'Sunita Rao', class_id: 'cs3a' },
  { email: 'sandeepcs3@college.ac.in', name: 'Sandeep Nair', class_id: 'cs3a' },
  { email: 'meenacs3@college.ac.in', name: 'Meena Iyer', class_id: 'cs3a' },
  { email: 'rohitcs3@college.ac.in', name: 'Rohit Joshi', class_id: 'cs3a' },
  { email: 'rekahcs3@college.ac.in', name: 'Rekha Menon', class_id: 'cs3a' },
  { email: 'deepakcs3@college.ac.in', name: 'Deepak Pillai', class_id: 'cs3a' },
  { email: 'anjucs3@college.ac.in', name: 'Anju Krishnan', class_id: 'cs3a' },
  { email: 'sureshcs3@college.ac.in', name: 'Suresh Bhat', class_id: 'cs3a' },
  { email: 'lalithacs3@college.ac.in', name: 'Lalita Kaur', class_id: 'cs3a' },
  { email: 'manishcs3@college.ac.in', name: 'Manish Kapoor', class_id: 'cs3a' },
  { email: 'sangeetacs3@college.ac.in', name: 'Sangeeta Das', class_id: 'cs3a' },

  // CS 3rd Year Section B
  { email: 'arjuncs3@college.ac.in', name: 'Arjun Mehta', class_id: 'cs3b' },
  { email: 'divyacs3@college.ac.in', name: 'Divya Agarwal', class_id: 'cs3b' },
  { email: 'karthikcs3@college.ac.in', name: 'Karthik Reddy', class_id: 'cs3b' },
  { email: 'shreyacs3@college.ac.in', name: 'Shreya Malhotra', class_id: 'cs3b' },
  { email: 'prasadcs3@college.ac.in', name: 'Prasad Kulkarni', class_id: 'cs3b' },
  { email: 'vaishnavibs3@college.ac.in', name: 'Vaishnavi Bhatt', class_id: 'cs3b' },
  { email: 'nikhilcs3@college.ac.in', name: 'Nikhil Shetty', class_id: 'cs3b' },
  { email: 'adityacs3@college.ac.in', name: 'Aditya Rane', class_id: 'cs3b' },
  { email: 'tanvics3@college.ac.in', name: 'Tanvi Chopra', class_id: 'cs3b' },
  { email: 'gauravcs3@college.ac.in', name: 'Gaurav Tiwari', class_id: 'cs3b' },
  { email: 'ridhics3@college.ac.in', name: 'Ridhi Saxena', class_id: 'cs3b' },
  { email: 'harshcs3@college.ac.in', name: 'Harsh Dubey', class_id: 'cs3b' },
  { email: 'nishaacs3@college.ac.in', name: 'Nisha Pandey', class_id: 'cs3b' },
  { email: 'yashcs3@college.ac.in', name: 'Yash Sinha', class_id: 'cs3b' },
  { email: 'pallavics3@college.ac.in', name: 'Pallavi Mishra', class_id: 'cs3b' },
  { email: 'siddharthcs3@college.ac.in', name: 'Siddharth Jain', class_id: 'cs3b' },
  { email: 'ishitacs3@college.ac.in', name: 'Ishita Bansal', class_id: 'cs3b' },
  { email: 'rohancs3@college.ac.in', name: 'Rohan Khanna', class_id: 'cs3b' },
  { email: 'saharacs3@college.ac.in', name: 'Sahar Ali', class_id: 'cs3b' },
  { email: 'vijaykcs3@college.ac.in', name: 'Vijay Kumar', class_id: 'cs3b' },

  // EC 2nd Year Section A
  { email: 'abhishekec2@college.ac.in', name: 'Abhishek Sinha', class_id: 'ec2a' },
  { email: 'anitaec2@college.ac.in', name: 'Anita Verma', class_id: 'ec2a' },
  { email: 'balrajec2@college.ac.in', name: 'Balraj Singh', class_id: 'ec2a' },
  { email: 'charuec2@college.ac.in', name: 'Charu Agarwal', class_id: 'ec2a' },
  { email: 'devendraec2@college.ac.in', name: 'Devendra Pal', class_id: 'ec2a' },
  { email: 'ektaec2@college.ac.in', name: 'Ekta Sharma', class_id: 'ec2a' },
  { email: 'fazilec2@college.ac.in', name: 'Fazil Ahmed', class_id: 'ec2a' },
  { email: 'gitaec2@college.ac.in', name: 'Gita Nair', class_id: 'ec2a' },
  { email: 'hemantec2@college.ac.in', name: 'Hemant Joshi', class_id: 'ec2a' },
  { email: 'indiraec2@college.ac.in', name: 'Indira Reddy', class_id: 'ec2a' },
  { email: 'javedec2@college.ac.in', name: 'Javed Khan', class_id: 'ec2a' },
  { email: 'kalpanaec2@college.ac.in', name: 'Kalpana Iyer', class_id: 'ec2a' },
  { email: 'lokeshec2@college.ac.in', name: 'Lokesh Menon', class_id: 'ec2a' },
  { email: 'madhuriec2@college.ac.in', name: 'Madhuri Das', class_id: 'ec2a' },
  { email: 'narendraec2@college.ac.in', name: 'Narendra Pillai', class_id: 'ec2a' },
  { email: 'omkarec2@college.ac.in', name: 'Omkar Bhatt', class_id: 'ec2a' },
  { email: 'padmaec2@college.ac.in', name: 'Padma Rao', class_id: 'ec2a' },
  { email: 'qaiserec2@college.ac.in', name: 'Qaiser Malik', class_id: 'ec2a' },
  { email: 'radhikaec2@college.ac.in', name: 'Radhika Patel', class_id: 'ec2a' },
  { email: 'sameerec2@college.ac.in', name: 'Sameer Gupta', class_id: 'ec2a' }
];

// Faculty data
export const faculty = [
  { email: 'drsingh@college.ac.in', name: 'Dr. Rajesh Singh' },
  { email: 'profverma@college.ac.in', name: 'Prof. Meera Verma' },
  { email: 'drkumar@college.ac.in', name: 'Dr. Anil Kumar' },
  { email: 'profsharma@college.ac.in', name: 'Prof. Priya Sharma' },
  { email: 'drpatel@college.ac.in', name: 'Dr. Sunil Patel' }
];

// Class-Faculty-Subject Mapping
export const classFacultySubjectMapping = [
  // CS 3rd Year Section A
  { class_id: 'cs3a', subject: 'Machine Learning', faculty_email: 'drsingh@college.ac.in' },
  { class_id: 'cs3a', subject: 'Computer Networks', faculty_email: 'profverma@college.ac.in' },
  { class_id: 'cs3a', subject: 'Database Systems', faculty_email: 'drkumar@college.ac.in' },
  { class_id: 'cs3a', subject: 'Software Engineering', faculty_email: 'profsharma@college.ac.in' },

  // CS 3rd Year Section B
  { class_id: 'cs3b', subject: 'Machine Learning', faculty_email: 'drsingh@college.ac.in' },
  { class_id: 'cs3b', subject: 'Computer Networks', faculty_email: 'drkumar@college.ac.in' },
  { class_id: 'cs3b', subject: 'Artificial Intelligence', faculty_email: 'profverma@college.ac.in' },
  { class_id: 'cs3b', subject: 'Web Technologies', faculty_email: 'drpatel@college.ac.in' },

  // EC 2nd Year Section A
  { class_id: 'ec2a', subject: 'Signals and Systems', faculty_email: 'profsharma@college.ac.in' },
  { class_id: 'ec2a', subject: 'Digital Electronics', faculty_email: 'drpatel@college.ac.in' },
  { class_id: 'ec2a', subject: 'Network Theory', faculty_email: 'drsingh@college.ac.in' },
  { class_id: 'ec2a', subject: 'Electromagnetic Fields', faculty_email: 'profverma@college.ac.in' }
];

// Feedback submissions storage (persisted in localStorage)
// Structure: { student_email, class_id, subject, faculty_email, ratings: [1-5, 1-5, ...], comment, timestamp }

// Initialize from localStorage or use empty array
const loadFeedbackSubmissions = () => {
  try {
    const stored = localStorage.getItem('feedloop_submissions');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading feedback submissions:', error);
    return [];
  }
};

export let feedbackSubmissions = loadFeedbackSubmissions();

// Save submissions to localStorage
export const saveFeedbackSubmissions = (submissions) => {
  try {
    localStorage.setItem('feedloop_submissions', JSON.stringify(submissions));
    feedbackSubmissions = submissions;
  } catch (error) {
    console.error('Error saving feedback submissions:', error);
  }
};
