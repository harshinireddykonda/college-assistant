// ============================================================
// COLLEGE ASSISTANT - SHARED JS (theme, auth, db helpers)
// ============================================================

// ---------- THEME ----------
function applyTheme() {
  const theme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.querySelector('.theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = localStorage.getItem('theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  localStorage.setItem('theme', next);
  applyTheme();
}

// ---------- AUTH / USER DB ----------
function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '{}');
}

function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
  const email = localStorage.getItem('currentUser');
  if (!email) return null;
  const users = getUsers();
  return users[email] ? { email, ...users[email] } : null;
}

function updateCurrentUser(updates) {
  const email = localStorage.getItem('currentUser');
  if (!email) return;
  const users = getUsers();
  users[email] = { ...users[email], ...updates };
  saveUsers(users);
}

function requireAuth() {
  if (!localStorage.getItem('currentUser')) {
    window.location.href = '../index.html';
  }
}

function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = '../index.html';
}

// ---------- CGPA PREDICTION ----------
function predictCGPA(prevGPA, attendance, internalMarks) {
  // Simple weighted formula
  const predicted = (prevGPA * 0.5) + (attendance / 100 * 3 * 0.3) + (internalMarks / 100 * 10 * 0.2);
  const clamped = Math.min(10, Math.max(0, predicted));
  return Math.round(clamped * 100) / 100;
}

function getPerformanceCategory(cgpa) {
  if (cgpa >= 8.5) return { label: 'Excellent', class: 'excellent' };
  if (cgpa >= 7) return { label: 'Good', class: 'good' };
  if (cgpa >= 5.5) return { label: 'Average', class: 'average' };
  return { label: 'Needs Improvement', class: 'poor' };
}

// ---------- PLACEMENT READINESS ----------
function calculatePlacementScore(user) {
  const cgpaScore = (user.cgpa / 10) * 25;
  const dsaScore = (user.dsaSkills / 100) * 25;
  const projectsScore = Math.min(user.projects / 5, 1) * 20;
  const certScore = Math.min(user.certifications / 5, 1) * 15;
  const commScore = (user.communication / 100) * 15;
  const total = cgpaScore + dsaScore + projectsScore + certScore + commScore;
  return Math.round(total);
}

function getPlacementSuggestions(user) {
  const suggestions = [];
  if (user.cgpa < 7) suggestions.push('Improve your CGPA — aim for at least 7.0+ for better placement chances.');
  if (user.dsaSkills < 60) suggestions.push('Strengthen Data Structures & Algorithms — practice on LeetCode/GFG daily.');
  if (user.projects < 3) suggestions.push('Build more projects — aim for at least 3 solid portfolio projects.');
  if (user.certifications < 2) suggestions.push('Earn more certifications in your domain (Coursera, NPTEL, etc).');
  if (user.communication < 60) suggestions.push('Work on communication skills — join clubs, practice mock interviews.');
  if (suggestions.length === 0) suggestions.push('Great job! You are well-prepared. Keep practicing mock interviews.');
  return suggestions;
}

// ---------- SUBJECT RECOMMENDER ----------
function recommendSubjects(interests, skills, marks) {
  const interestLower = (interests + ' ' + skills).toLowerCase();
  const allRecommendations = [
    { keywords: ['ai', 'machine learning', 'ml', 'data science', 'python'], subject: 'Machine Learning', difficulty: 'Hard', career: 'Data Scientist, ML Engineer' },
    { keywords: ['web', 'frontend', 'react', 'javascript', 'html'], subject: 'Web Development', difficulty: 'Medium', career: 'Frontend Developer, Full Stack Developer' },
    { keywords: ['data', 'sql', 'database', 'analytics'], subject: 'Database Management Systems', difficulty: 'Medium', career: 'Database Administrator, Data Analyst' },
    { keywords: ['security', 'cyber', 'hacking', 'network'], subject: 'Cyber Security', difficulty: 'Hard', career: 'Security Analyst, Penetration Tester' },
    { keywords: ['cloud', 'aws', 'devops', 'docker'], subject: 'Cloud Computing', difficulty: 'Medium', career: 'Cloud Engineer, DevOps Engineer' },
    { keywords: ['app', 'android', 'mobile', 'flutter', 'kotlin'], subject: 'Mobile App Development', difficulty: 'Medium', career: 'Mobile App Developer' },
    { keywords: ['algorithm', 'dsa', 'competitive', 'coding'], subject: 'Advanced Algorithms', difficulty: 'Hard', career: 'SDE, Competitive Programmer' },
    { keywords: ['design', 'ui', 'ux', 'graphics'], subject: 'UI/UX Design', difficulty: 'Easy', career: 'UI/UX Designer, Product Designer' },
    { keywords: ['game', 'unity', 'unreal'], subject: 'Game Development', difficulty: 'Hard', career: 'Game Developer' },
    { keywords: ['blockchain', 'crypto', 'web3'], subject: 'Blockchain Technology', difficulty: 'Hard', career: 'Blockchain Developer' }
  ];

  let matches = allRecommendations.filter(r => r.keywords.some(k => interestLower.includes(k)));

  if (matches.length === 0) {
    matches = [
      { subject: 'Data Structures & Algorithms', difficulty: 'Medium', career: 'Software Engineer' },
      { subject: 'Web Development', difficulty: 'Easy', career: 'Web Developer' },
      { subject: 'Database Management Systems', difficulty: 'Medium', career: 'Data Analyst' }
    ];
  }

  // If marks are low, prefer easier subjects
  const marksNum = parseFloat(marks) || 70;
  if (marksNum < 60) {
    matches = matches.map(m => ({ ...m, difficulty: m.difficulty === 'Hard' ? 'Medium' : m.difficulty }));
  }

  return matches.slice(0, 4);
}

// ---------- AI CHATBOT ----------
function getChatbotResponse(question) {
  const q = question.toLowerCase();

  if (q.includes('cgpa') && (q.includes('improve') || q.includes('increase') || q.includes('better'))) {
    return "To improve your CGPA: 1) Attend all classes regularly (boosts internal marks), 2) Focus on understanding concepts rather than rote learning, 3) Solve previous year question papers, 4) Form study groups for difficult subjects, 5) Consult professors during office hours for doubts. Consistency across semesters matters more than cramming before exams!";
  }
  if (q.includes('ai project') || (q.includes('project') && q.includes('ai'))) {
    return "Great AI project ideas: 1) Resume Screening System using NLP, 2) Movie Recommendation System, 3) Handwritten Digit Recognition (MNIST), 4) Chatbot using Python + NLTK, 5) Sentiment Analysis on Twitter data, 6) Image Classification with CNN, 7) Stock Price Predictor using LSTM. Start with something using a public dataset on Kaggle!";
  }
  if (q.includes('certification') && (q.includes('data science') || q.includes('ds'))) {
    return "Best certifications for Data Science: 1) Google Data Analytics Certificate (Coursera), 2) IBM Data Science Professional Certificate, 3) NPTEL - Data Science for Engineers, 4) Microsoft Certified: Azure Data Scientist Associate, 5) Kaggle micro-courses (free, great for hands-on practice). Combine certifications with real Kaggle competition projects!";
  }
  if (q.includes('attendance')) {
    return "To maintain good attendance: set reminders for classes, avoid back-to-back leaves, and if you must miss a class, inform faculty in advance and get notes from classmates. Most colleges require 75% minimum attendance to sit for exams — check your Attendance Tracker page regularly!";
  }
  if (q.includes('placement') || q.includes('job') || q.includes('interview')) {
    return "For placement readiness: 1) Master DSA (arrays, trees, graphs, DP), 2) Build 3-4 strong projects with GitHub repos, 3) Get at least 2 relevant certifications, 4) Practice mock interviews (HR + technical), 5) Polish your resume and LinkedIn profile, 6) Maintain CGPA above 7.0. Check your Placement Readiness Analyzer for a personalized score!";
  }
  if (q.includes('resume')) {
    return "Resume tips: Keep it 1 page, use action verbs (built, developed, optimized), quantify achievements with numbers, include a GitHub/portfolio link, highlight projects relevant to your target role, and proofread for typos. Use the Resume Analyzer tool on your dashboard for a detailed score!";
  }
  if (q.includes('dsa') || q.includes('data structure')) {
    return "To master DSA: Start with Arrays & Strings, then Linked Lists, Stacks/Queues, Trees, Graphs, and Dynamic Programming. Practice on LeetCode (aim for 2-3 problems/day), follow patterns rather than memorizing solutions, and revise weekly. Striver's SDE Sheet is a great structured resource!";
  }
  if (q.includes('study') && q.includes('plan')) {
    return "Use the Smart Study Planner to set daily schedules and weekly goals! Tips: Study difficult subjects when you're most alert (usually mornings), use the Pomodoro technique (25 min focus + 5 min break), and review your notes within 24 hours of learning new material for better retention.";
  }
  if (q.includes('hello') || q.includes('hi ') || q === 'hi' || q.includes('hey')) {
    return "Hello! 👋 I'm your AI academic assistant. Ask me about improving your CGPA, project ideas, certifications, placement prep, or study planning!";
  }
  if (q.includes('thank')) {
    return "You're welcome! All the best with your studies and career goals! 🎓";
  }

  return "I can help you with: CGPA improvement tips, AI/ML project ideas, certification recommendations, placement preparation, DSA strategy, resume tips, and study planning. Try asking something like 'How can I improve my CGPA?' or 'Suggest AI projects'!";
}

// ---------- RESUME ANALYZER ----------
function analyzeResume(text) {
  const lower = text.toLowerCase();
  const keywords = {
    skills: ['python', 'java', 'c++', 'javascript', 'sql', 'react', 'node', 'machine learning', 'data structures', 'git'],
    sections: ['education', 'experience', 'projects', 'skills', 'certifications', 'achievements'],
    actionVerbs: ['developed', 'built', 'created', 'designed', 'implemented', 'led', 'managed', 'optimized', 'improved']
  };

  let score = 0;
  const feedback = [];

  const skillsFound = keywords.skills.filter(k => lower.includes(k));
  score += Math.min(skillsFound.length * 4, 30);
  if (skillsFound.length < 3) feedback.push('Add more technical skills relevant to your target role.');

  const sectionsFound = keywords.sections.filter(k => lower.includes(k));
  score += sectionsFound.length * 6;
  const missingSections = keywords.sections.filter(k => !lower.includes(k));
  if (missingSections.length > 0) feedback.push('Consider adding sections: ' + missingSections.join(', ') + '.');

  const verbsFound = keywords.actionVerbs.filter(k => lower.includes(k));
  score += Math.min(verbsFound.length * 3, 15);
  if (verbsFound.length < 3) feedback.push('Use more strong action verbs (developed, built, optimized, etc).');

  const hasNumbers = /\d/.test(text);
  if (hasNumbers) score += 10; else feedback.push('Quantify your achievements with numbers (e.g., "improved performance by 30%").');

  const wordCount = text.split(/\s+/).length;
  if (wordCount < 100) feedback.push('Your resume seems too short — add more detail about projects and experience.');
  else if (wordCount > 600) feedback.push('Your resume might be too long — try to keep it concise (1 page ideal).');
  else score += 10;

  if (lower.includes('github') || lower.includes('linkedin')) score += 5;
  else feedback.push('Add links to your GitHub/LinkedIn profile.');

  score = Math.min(100, Math.round(score));
  if (feedback.length === 0) feedback.push('Excellent! Your resume covers all the key areas well.');

  return { score, feedback, skillsFound, sectionsFound };
}

// ---------- SKILL GAP ANALYSIS ----------
function analyzeSkillGap(user) {
  const targetLevels = {
    'DSA': 80,
    'Web Development': 70,
    'Communication': 75,
    'Projects': 80,
    'Certifications': 70,
    'Aptitude': 75
  };

  const currentLevels = {
    'DSA': user.dsaSkills || 50,
    'Web Development': user.webDev || 50,
    'Communication': user.communication || 50,
    'Projects': Math.min((user.projects || 0) * 20, 100),
    'Certifications': Math.min((user.certifications || 0) * 20, 100),
    'Aptitude': user.aptitude || 50
  };

  return Object.keys(targetLevels).map(skill => ({
    skill,
    current: currentLevels[skill],
    target: targetLevels[skill],
    gap: Math.max(0, targetLevels[skill] - currentLevels[skill])
  }));
}

// ---------- LEADERBOARD ----------
function getLeaderboard() {
  const users = getUsers();
  const currentEmail = localStorage.getItem('currentUser');

  return Object.entries(users).map(([email, u]) => ({
    email,
    name: u.name,
    cgpa: u.cgpa,
    placementScore: calculatePlacementScore(u),
    isCurrent: email === currentEmail
  })).sort((a, b) => b.placementScore - a.placementScore);
}

// ---------- INIT ON LOAD ----------
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
});
