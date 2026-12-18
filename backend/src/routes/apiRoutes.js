const express = require('express');
const router = express.Router();
const {
  // Auth
  login,
  register,
  getMe,
  updateProfile,
  // User Management
  getUsers,
  toggleUserStatus,
  updateUser,
  deleteUser,
  // Questions
  getQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  approveQuestion,
  rejectQuestion,
  // Study Materials & RAG
  getStudyMaterials,
  uploadStudyMaterial,
  uploadAndProcessPdf,
  triggerRagProcessing,
  approveAllRagQuestions,
  // Quizzes
  getQuizzes,
  getQuizById,
  createQuiz,
  toggleQuizPublish,
  submitQuizAttempt,
  getStudentQuizAttempts,
  // Interviews
  getInterviewSlots,
  createInterviewSlot,
  bookInterviewSlot,
  updateSlotStatus,
  // Feedback
  submitInterviewFeedback,
  getStudentFeedback,
  getAllFeedbacks,
  // Analytics
  getStudentDashboard,
  getFacultyDashboard,
  getPlacementOfficerDashboard,
  getLeaderboard,
  getNotifications,
  // Placement Drives
  getPlacementDrives,
  createPlacementDrive,
  updatePlacementDrive,
  deletePlacementDrive,
  registerForPlacementDrive,
} = require('../controllers/apiControllers');

const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Auth Routes
router.post('/auth/login', login);
router.post('/auth/register', register);
router.get('/auth/me', getMe);
router.put('/auth/profile', updateProfile);

// User Management (Placement Officer / Super User)
router.get('/users', getUsers);
router.post('/users', register);
router.put('/users/:id', updateUser);
router.patch('/users/:id/status', toggleUserStatus);
router.delete('/users/:id', deleteUser);

// Question Bank Routes (Faculty & Placement Officer)
router.get('/questions', getQuestions);
router.post('/questions', createQuestion);
router.put('/questions/:id', updateQuestion);
router.delete('/questions/:id', deleteQuestion);
router.patch('/questions/:id/approve', approveQuestion);
router.patch('/questions/:id/reject', rejectQuestion);

const multer = require('multer');
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 30 * 1024 * 1024 }, // 30 MB max
});

// Study Materials & RAG Routes (Faculty)
router.get('/study-materials', getStudyMaterials);
router.post('/study-materials', uploadStudyMaterial);
router.post('/study-materials/upload-pdf', upload.single('file'), uploadAndProcessPdf);
router.post('/study-materials/:id/rag-process', triggerRagProcessing);
router.post('/study-materials/:id/approve-all', approveAllRagQuestions);

// Quiz Routes
router.get('/quizzes', getQuizzes);
router.get('/quizzes/:id', getQuizById);
router.post('/quizzes', createQuiz);
router.patch('/quizzes/:id/publish', toggleQuizPublish);
router.post('/quizzes/:id/attempt', submitQuizAttempt);
router.get('/quiz-attempts', getStudentQuizAttempts);

// Interview Routes
router.get('/interviews/slots', getInterviewSlots);
router.post('/interviews/slots', createInterviewSlot);
router.post('/interviews/slots/:id/book', bookInterviewSlot);
router.patch('/interviews/slots/:id/status', updateSlotStatus);

// Interview Feedback Routes
router.post('/feedback', submitInterviewFeedback);
router.get('/feedback/student/:studentId', getStudentFeedback);
router.get('/feedback/all', getAllFeedbacks);

// Dashboard & Analytics Routes
router.get('/analytics/student', getStudentDashboard);
router.get('/analytics/faculty', getFacultyDashboard);
router.get('/analytics/placement-officer', getPlacementOfficerDashboard);
router.get('/analytics/leaderboard', getLeaderboard);
router.get('/notifications', getNotifications);

// Placement Drives Routes (Placement Officer & Student)
router.get('/drives', getPlacementDrives);
router.post('/drives', createPlacementDrive);
router.put('/drives/:id', updatePlacementDrive);
router.delete('/drives/:id', deletePlacementDrive);
router.post('/drives/:id/register', registerForPlacementDrive);

module.exports = router;
