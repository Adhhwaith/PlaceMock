import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

// Modals
import QuizModal from './components/modals/QuizModal';
import BookInterviewModal from './components/modals/BookInterviewModal';
import SubmitFeedbackModal from './components/modals/SubmitFeedbackModal';
import AddQuestionModal from './components/modals/AddQuestionModal';
import UploadMaterialModal from './components/modals/UploadMaterialModal';
import CreateSlotModal from './components/modals/CreateSlotModal';

// Student Components
import StudentDashboard from './components/student/StudentDashboard';
import StudentQuizzes from './components/student/StudentQuizzes';
import StudentResults from './components/student/StudentResults';
import StudentMockInterviews from './components/student/StudentMockInterviews';
import StudentFeedback from './components/student/StudentFeedback';
import StudentLeaderboard from './components/student/StudentLeaderboard';
import StudentProfile from './components/student/StudentProfile';
import StudentPlacementDrives from './components/student/StudentPlacementDrives';

// Faculty Components
import FacultyDashboard from './components/faculty/FacultyDashboard';
import FacultyStudyMaterials from './components/faculty/FacultyStudyMaterials';
import FacultyRagGenerator from './components/faculty/FacultyRagGenerator';
import FacultyQuestionBank from './components/faculty/FacultyQuestionBank';
import FacultyQuizManagement from './components/faculty/FacultyQuizManagement';
import FacultyStudentPerformance from './components/faculty/FacultyStudentPerformance';
import FacultySlotManagement from './components/faculty/FacultySlotManagement';
import FacultyMockInterviews from './components/faculty/FacultyMockInterviews';

// Placement Officer Components
import PlacementOfficerDashboard from './components/placement/PlacementOfficerDashboard';
import PlacementOfficerUserManagement from './components/placement/PlacementOfficerUserManagement';
import PlacementOfficerPerformanceMonitoring from './components/placement/PlacementOfficerPerformanceMonitoring';
import PlacementOfficerDrives from './components/placement/PlacementOfficerDrives';
import AuthPage from './components/auth/AuthPage';

import { apiService } from './services/api';

export default function App() {
  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('placemock_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // STRICT 3 ROLES: 'STUDENT' | 'FACULTY' | 'PLACEMENT_OFFICER'
  const [currentRole, setCurrentRole] = useState(() => {
    try {
      const saved = localStorage.getItem('placemock_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.role) return parsed.role;
      }
    } catch (e) {}
    return 'STUDENT';
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  // Primary Data State
  const [quizzes, setQuizzes] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [studyMaterials, setStudyMaterials] = useState([]);
  const [interviewSlots, setInterviewSlots] = useState([]);
  const [interviewFeedbacks, setInterviewFeedbacks] = useState([]);
  const [quizAttempts, setQuizAttempts] = useState([]);
  const [users, setUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [leaderboardData, setLeaderboardData] = useState(null);
  const [studentStats, setStudentStats] = useState(null);
  const [facultyStats, setFacultyStats] = useState(null);
  const [officerStats, setOfficerStats] = useState(null);
  const [placementDrives, setPlacementDrives] = useState([]);

  // Active Modals State
  const [activeQuizModal, setActiveQuizModal] = useState(null);
  const [bookingSlot, setBookingSlot] = useState(null);
  const [evaluatingSlot, setEvaluatingSlot] = useState(null);
  const [showAddQuestionModal, setShowAddQuestionModal] = useState(false);
  const [showUploadMaterialModal, setShowUploadMaterialModal] = useState(false);
  const [showCreateSlotModal, setShowCreateSlotModal] = useState(false);

  // Load initial data from Backend API
  const loadInitialData = async () => {
    try {
      const [
        quizzesRes,
        questionsRes,
        materialsRes,
        slotsRes,
        feedbackRes,
        attemptsRes,
        usersRes,
        leaderboardRes,
        studentDashRes,
        facultyDashRes,
        officerDashRes,
        notifsRes,
        drivesRes,
      ] = await Promise.all([
        apiService.getQuizzes(),
        apiService.getQuestions(),
        apiService.getStudyMaterials(),
        apiService.getInterviewSlots(),
        apiService.getAllFeedbacks(),
        apiService.getQuizAttempts(),
        apiService.getUsers(),
        apiService.getLeaderboard(),
        apiService.getStudentDashboard(),
        apiService.getFacultyDashboard(),
        apiService.getPlacementOfficerDashboard(),
        apiService.getNotifications(),
        apiService.getPlacementDrives(),
      ]);

      if (quizzesRes?.quizzes) setQuizzes(quizzesRes.quizzes);
      if (questionsRes?.questions) setQuestions(questionsRes.questions);
      if (materialsRes?.materials) setStudyMaterials(materialsRes.materials);
      if (slotsRes?.slots) setInterviewSlots(slotsRes.slots);
      if (feedbackRes?.feedbacks) setInterviewFeedbacks(feedbackRes.feedbacks);
      if (attemptsRes?.attempts) setQuizAttempts(attemptsRes.attempts);
      if (usersRes?.users) setUsers(usersRes.users);
      if (leaderboardRes) setLeaderboardData(leaderboardRes);
      if (studentDashRes?.stats) setStudentStats(studentDashRes.stats);
      if (facultyDashRes?.stats) setFacultyStats(facultyDashRes.stats);
      if (officerDashRes?.stats) setOfficerStats(officerDashRes.stats);
      if (notifsRes?.notifications) setNotifications(notifsRes.notifications);
      if (drivesRes?.drives) setPlacementDrives(drivesRes.drives);
    } catch (err) {
      console.warn('Initial load fallback used:', err.message);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  const handleLoginSuccess = (user, token) => {
    setCurrentUser(user);
    if (user?.role) setCurrentRole(user.role);
    try {
      localStorage.setItem('placemock_user', JSON.stringify(user));
      if (token) localStorage.setItem('placemock_token', token);
    } catch (e) {}
    loadInitialData();
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('placemock_user');
      localStorage.removeItem('placemock_token');
    } catch (e) {}
  };

  // When changing roles, reset activeTab to 'dashboard' to prevent unauthorized view access
  const handleRoleChange = (newRole) => {
    setCurrentRole(newRole);
    setActiveTab('dashboard');
    // If the currently logged in account is already in this role, keep it
    if (currentUser && currentUser.role === newRole) {
      return;
    }
    const matchedUser = users.find((u) => u.role === newRole);
    if (matchedUser) {
      setCurrentUser(matchedUser);
      try {
        localStorage.setItem('placemock_user', JSON.stringify(matchedUser));
      } catch (e) {}
    }
  };

  const handleUpdateProfile = async (updatedData) => {
    try {
      const payload = {
        _id: currentUser?._id,
        email: currentUser?.email,
        ...updatedData,
      };
      const res = await apiService.updateProfile(payload);
      const updatedUser = res?.user ? { ...currentUser, ...res.user } : { ...currentUser, ...updatedData };

      setCurrentUser(updatedUser);
      try {
        localStorage.setItem('placemock_user', JSON.stringify(updatedUser));
      } catch (e) {}

      setUsers((prev) =>
        prev.map((u) =>
          u._id === updatedUser._id || (u.email && u.email === updatedUser.email)
            ? { ...u, ...updatedUser }
            : u
        )
      );
      return updatedUser;
    } catch (err) {
      console.error('Failed to update profile:', err);
      const fallbackUser = { ...currentUser, ...updatedData };
      setCurrentUser(fallbackUser);
      try {
        localStorage.setItem('placemock_user', JSON.stringify(fallbackUser));
      } catch (e) {}
      return fallbackUser;
    }
  };

  // Student Actions
  const handleStartQuiz = async (quiz) => {
    const fullQuizRes = await apiService.getQuizById(quiz._id);
    if (fullQuizRes?.quiz) {
      setActiveQuizModal(fullQuizRes.quiz);
    } else {
      setActiveQuizModal(quiz);
    }
  };

  const handleCompleteQuiz = async (result) => {
    setQuizAttempts((prev) => [result, ...prev]);
    await apiService.submitQuizAttempt(result.quizId, {
      answers: result.answerBreakdown,
      timeTakenSeconds: result.timeTakenSeconds,
    });
  };

  const handleBookSlot = async (slotId, bookingData) => {
    setInterviewSlots((prev) =>
      prev.map((s) =>
        s._id === slotId
          ? {
              ...s,
              isBooked: true,
              status: 'booked',
              bookedBy: currentUser?._id || 'usr_student_01',
              bookedByName: currentUser?.name || 'Candidate Student',
              studentNotes: bookingData.studentNotes,
            }
          : s
      )
    );
    await apiService.bookInterviewSlot(slotId, {
      ...bookingData,
      bookedBy: currentUser?._id,
      bookedByName: currentUser?.name,
    });
  };

  // Faculty Interview Actions
  const handleSubmitFeedback = async (feedbackData) => {
    const facultyInterviewer = activeUser?.name
      ? `${activeUser.name} (Faculty Interviewer)`
      : 'Dr. Ramesh Kulkarni (Faculty Interviewer)';
    const newFeedback = {
      _id: 'fb_' + Date.now(),
      facultyId: activeUser?._id || 'usr_faculty_01',
      interviewerName: facultyInterviewer,
      ...feedbackData,
    };
    setInterviewFeedbacks((prev) => [newFeedback, ...prev]);
    setInterviewSlots((prev) =>
      prev.map((s) =>
        s._id === feedbackData.interviewSlotId
          ? { ...s, feedbackSubmitted: true, status: 'completed' }
          : s
      )
    );
    await apiService.submitFeedback({
      facultyId: activeUser?._id || 'usr_faculty_01',
      interviewerName: facultyInterviewer,
      ...feedbackData,
    });
  };

  const handleCreateSlot = async (slotData) => {
    const facultyInterviewer = activeUser?.name
      ? `${activeUser.name} (Faculty Interviewer)`
      : 'Dr. Ramesh Kulkarni (Faculty Interviewer)';
    const newSlot = {
      _id: 'slot_' + Date.now(),
      facultyId: activeUser?._id || 'usr_faculty_01',
      interviewerName: facultyInterviewer,
      ...slotData,
      isBooked: false,
    };
    setInterviewSlots((prev) => [newSlot, ...prev]);
    await apiService.createInterviewSlot({
      facultyId: activeUser?._id || 'usr_faculty_01',
      interviewerName: facultyInterviewer,
      ...slotData,
    });
  };

  const handleUpdateSlotStatus = async (slotId, status) => {
    setInterviewSlots((prev) =>
      prev.map((s) => (s._id === slotId ? { ...s, status } : s))
    );
  };

  const handleToggleUserStatus = async (userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u._id === userId ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
      )
    );
    await apiService.toggleUserStatus(userId);
  };

  const handleAddUser = async (newUserData) => {
    const res = await apiService.createUser(newUserData);
    if (res?.user) {
      setUsers((prev) => [res.user, ...prev]);
    } else {
      const user = {
        _id: 'usr_' + Date.now(),
        ...newUserData,
        status: 'active',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&q=80',
      };
      setUsers((prev) => [user, ...prev]);
    }
  };

  const handleDeleteUser = async (userId) => {
    setUsers((prev) => prev.filter((u) => u._id !== userId));
    const res = await apiService.deleteUser(userId);
    return res;
  };

  // Faculty Actions
  const handleAddQuestion = async (questionData) => {
    const newQ = {
      _id: 'q_' + Date.now(),
      ...questionData,
    };
    setQuestions((prev) => [newQ, ...prev]);
    await apiService.createQuestion(questionData);
  };

  const handleDeleteQuestion = async (questionId) => {
    setQuestions((prev) => prev.filter((q) => q._id !== questionId));
    await apiService.deleteQuestion(questionId);
  };

  const handleApproveQuestion = async (questionId) => {
    setQuestions((prev) =>
      prev.map((q) => (q._id === questionId ? { ...q, status: 'approved' } : q))
    );
    await apiService.approveQuestion(questionId);
  };

  const handleRejectQuestion = async (questionId) => {
    setQuestions((prev) =>
      prev.map((q) => (q._id === questionId ? { ...q, status: 'rejected' } : q))
    );
  };

  const handleUploadPdfMaterial = async (formData) => {
    const res = await apiService.uploadPdfMaterial(formData);
    if (res?.success) {
      if (res.material) {
        setStudyMaterials((prev) => [res.material, ...prev]);
      }
      if (res.suggestedQuestions) {
        setQuestions((prev) => [...res.suggestedQuestions, ...prev]);
      }
      return res;
    }
    return res || { success: false, message: 'Upload failed' };
  };

  const handleApproveAllAndPublishQuiz = async (materialId) => {
    const res = await apiService.approveAllRagQuestions(materialId);
    if (res?.success) {
      setQuestions((prev) =>
        prev.map((q) =>
          q.ragSourceDocument === materialId ? { ...q, status: 'approved' } : q
        )
      );
      if (res.quiz) {
        setQuizzes((prev) => [res.quiz, ...prev]);
      }
      return res;
    }
    return res || { success: false, message: 'Failed to approve questions' };
  };

  const handleUploadMaterial = async (matDataOrFormData) => {
    if (matDataOrFormData instanceof FormData) {
      return await handleUploadPdfMaterial(matDataOrFormData);
    }
    const newMat = {
      _id: 'sm_' + Date.now(),
      ...matDataOrFormData,
      ragProcessed: false,
      extractedTopics: [],
      chunkCount: 0,
      suggestedQuestionsCount: 0,
      approvedQuestionsCount: 0,
    };
    setStudyMaterials((prev) => [newMat, ...prev]);
    await apiService.uploadStudyMaterial(matDataOrFormData);
  };

  const handleTriggerRag = async (materialId) => {
    const res = await apiService.triggerRagProcess(materialId);
    if (res?.material) {
      setStudyMaterials((prev) =>
        prev.map((m) => (m._id === materialId ? res.material : m))
      );
    }
    if (res?.suggestedQuestions) {
      setQuestions((prev) => [...res.suggestedQuestions, ...prev]);
    }
    return res;
  };

  const handleTogglePublishQuiz = async (quizId) => {
    setQuizzes((prev) =>
      prev.map((q) => (q._id === quizId ? { ...q, isPublished: !q.isPublished } : q))
    );
    await apiService.toggleQuizPublish(quizId);
  };

  const handleCreateQuiz = async (quizData) => {
    const newQuiz = {
      _id: 'quiz_' + Date.now(),
      ...quizData,
      attemptsCount: 0,
      averageScore: 0,
    };
    setQuizzes((prev) => [newQuiz, ...prev]);
    await apiService.createQuiz(quizData);
  };

  // Placement Drive Handlers
  const handleCreateDrive = async (driveData) => {
    try {
      const res = await apiService.createPlacementDrive(driveData);
      if (res?.success && res?.drive) {
        setPlacementDrives((prev) => [res.drive, ...prev]);
        return res;
      }
    } catch (e) {
      console.error('Error creating drive:', e);
    }
  };

  const handleUpdateDrive = async (id, driveData) => {
    try {
      const res = await apiService.updatePlacementDrive(id, driveData);
      if (res?.success && res?.drive) {
        setPlacementDrives((prev) =>
          prev.map((d) => (d._id === id ? res.drive : d))
        );
      }
    } catch (e) {
      console.error('Error updating drive:', e);
    }
  };

  const handleDeleteDrive = async (id) => {
    try {
      const res = await apiService.deletePlacementDrive(id);
      if (res?.success) {
        setPlacementDrives((prev) => prev.filter((d) => d._id !== id));
      }
    } catch (e) {
      console.error('Error deleting drive:', e);
    }
  };

  const handleRegisterDrive = async (driveId) => {
    try {
      const studentId = currentUser?._id || currentUser?.id || 'usr_student_01';
      const res = await apiService.registerForPlacementDrive(driveId, studentId);
      if (res?.success) {
        setPlacementDrives((prev) =>
          prev.map((d) => {
            if (d._id === driveId) {
              const list = d.registeredStudents ? [...d.registeredStudents] : [];
              const already = list.includes(studentId);
              const nextList = already
                ? list.filter((s) => s !== studentId)
                : [...list, studentId];
              return { ...d, registeredStudents: nextList };
            }
            return d;
          })
        );
      }
    } catch (e) {
      console.error('Error registering for drive:', e);
    }
  };

  const pendingRagQuestions = questions.filter(
    (q) => q.isRagGenerated && q.status === 'pending_review'
  );

  // If not authenticated, render the Login / Registration Page
  if (!currentUser) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  const activeUser =
    (currentUser && currentUser.role === currentRole ? currentUser : null) ||
    currentUser ||
    users.find((u) => u.role === currentRole) || {
      name:
        currentRole === 'STUDENT'
          ? 'Adwait Sharma'
          : currentRole === 'FACULTY'
          ? 'Dr. Ramesh Kulkarni'
          : 'Prof. Vikram Malhotra',
      role: currentRole,
    };

  return (
    <div className="app-container">
      {/* Spotify-Inspired Fixed Left Sidebar Navigation */}
      <Sidebar
        currentRole={currentRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={activeUser}
        onLogout={handleLogout}
      />

      {/* Main Content Wrapper */}
      <div className="main-wrapper">
        {/* Sticky Top Header */}
        <Header
          currentRole={currentRole}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          notifications={notifications}
          onOpenProfile={() => setActiveTab('profile')}
          user={activeUser}
          onLogout={handleLogout}
        />

        {/* Content Body Area */}
        <main className="content-body">
          {/* ================= STUDENT MODULE ================= */}
          {currentRole === 'STUDENT' && (
            <>
              {activeTab === 'dashboard' && (
                <StudentDashboard
                  user={activeUser}
                  stats={studentStats}
                  recentQuizzes={quizAttempts}
                  upcomingInterview={interviewSlots.find(
                    (s) =>
                      s.isBooked &&
                      (s.bookedBy === activeUser?._id ||
                        s.bookedByName === activeUser?.name ||
                        s.bookedBy === 'usr_student_01')
                  )}
                  drives={placementDrives}
                  onRegister={handleRegisterDrive}
                  onStartQuiz={handleStartQuiz}
                  onNavigate={setActiveTab}
                />
              )}
              {activeTab === 'placement-drives' && (
                <StudentPlacementDrives
                  drives={placementDrives}
                  user={activeUser}
                  onRegister={handleRegisterDrive}
                />
              )}
              {activeTab === 'quizzes' && (
                <StudentQuizzes quizzes={quizzes} onStartQuiz={handleStartQuiz} />
              )}
              {activeTab === 'results' && (
                <StudentResults attempts={quizAttempts} />
              )}
              {activeTab === 'interviews' && (
                <StudentMockInterviews
                  slots={interviewSlots}
                  user={activeUser}
                  onOpenBookModal={(slot) => setBookingSlot(slot)}
                />
              )}
              {activeTab === 'feedback' && (
                <StudentFeedback feedbacks={interviewFeedbacks} />
              )}
              {activeTab === 'leaderboard' && (
                <StudentLeaderboard leaderboardData={leaderboardData} />
              )}
              {activeTab === 'profile' && (
                <StudentProfile
                  user={activeUser}
                  onUpdateProfile={handleUpdateProfile}
                />
              )}
            </>
          )}

          {/* ================= FACULTY MODULE ================= */}
          {/* ================= FACULTY MODULE ================= */}
          {currentRole === 'FACULTY' && (
            <>
              {activeTab === 'dashboard' && (
                <FacultyDashboard
                  user={activeUser}
                  stats={facultyStats}
                  upcomingSlots={interviewSlots}
                  onNavigate={setActiveTab}
                  onOpenAddQuestion={() => setShowAddQuestionModal(true)}
                  onOpenUploadDoc={() => setShowUploadMaterialModal(true)}
                  onOpenCreateSlot={() => setShowCreateSlotModal(true)}
                  onOpenConductInterview={(slot) => setEvaluatingSlot(slot)}
                />
              )}
              {activeTab === 'study-materials' && (
                <FacultyStudyMaterials
                  materials={studyMaterials}
                  onOpenUploadModal={() => setShowUploadMaterialModal(true)}
                  onTriggerRag={handleTriggerRag}
                />
              )}
              {activeTab === 'rag-generator' && (
                <FacultyRagGenerator
                  materials={studyMaterials}
                  pendingRagQuestions={pendingRagQuestions}
                  onApproveQuestion={handleApproveQuestion}
                  onRejectQuestion={handleRejectQuestion}
                  onTriggerRag={handleTriggerRag}
                  onUploadPdfMaterial={handleUploadPdfMaterial}
                  onApproveAllAndPublishQuiz={handleApproveAllAndPublishQuiz}
                />
              )}
              {activeTab === 'question-bank' && (
                <FacultyQuestionBank
                  questions={questions}
                  onOpenAddModal={() => setShowAddQuestionModal(true)}
                  onDeleteQuestion={handleDeleteQuestion}
                  onApproveQuestion={handleApproveQuestion}
                />
              )}
              {activeTab === 'quiz-management' && (
                <FacultyQuizManagement
                  quizzes={quizzes}
                  onTogglePublish={handleTogglePublishQuiz}
                  onCreateQuiz={handleCreateQuiz}
                />
              )}
              {activeTab === 'slot-management' && (
                <FacultySlotManagement
                  slots={interviewSlots}
                  onOpenCreateSlot={() => setShowCreateSlotModal(true)}
                  onUpdateStatus={handleUpdateSlotStatus}
                />
              )}
              {activeTab === 'mock-interviews' && (
                <FacultyMockInterviews
                  slots={interviewSlots}
                  onOpenFeedbackModal={(slot) => setEvaluatingSlot(slot)}
                />
              )}
              {activeTab === 'student-performance' && (
                <FacultyStudentPerformance attempts={quizAttempts} />
              )}
              {activeTab === 'profile' && (
                <StudentProfile
                  user={activeUser}
                  onUpdateProfile={handleUpdateProfile}
                />
              )}
            </>
          )}

          {/* ================= PLACEMENT OFFICER / SUPER USER MODULE ================= */}
          {currentRole === 'PLACEMENT_OFFICER' && (
            <>
              {activeTab === 'dashboard' && (
                <PlacementOfficerDashboard
                  user={activeUser}
                  stats={officerStats}
                  upcomingSlots={interviewSlots.filter((s) => s.isBooked)}
                  recentFeedback={interviewFeedbacks}
                  drives={placementDrives}
                  onNavigate={setActiveTab}
                />
              )}
              {activeTab === 'placement-drives' && (
                <PlacementOfficerDrives
                  drives={placementDrives}
                  onCreateDrive={handleCreateDrive}
                  onUpdateDrive={handleUpdateDrive}
                  onDeleteDrive={handleDeleteDrive}
                />
              )}
              {activeTab === 'user-management' && (
                <PlacementOfficerUserManagement
                  users={users}
                  currentUser={activeUser}
                  onToggleStatus={handleToggleUserStatus}
                  onAddUser={handleAddUser}
                  onDeleteUser={handleDeleteUser}
                />
              )}
              {activeTab === 'performance-monitoring' && (
                <PlacementOfficerPerformanceMonitoring
                  feedbacks={interviewFeedbacks}
                  attempts={quizAttempts}
                />
              )}
              {activeTab === 'profile' && (
                <StudentProfile
                  user={activeUser}
                  onUpdateProfile={handleUpdateProfile}
                />
              )}
            </>
          )}
        </main>
      </div>

      {/* Global Interactive Modals */}
      {activeQuizModal && (
        <QuizModal
          quiz={activeQuizModal}
          onClose={() => setActiveQuizModal(null)}
          onComplete={handleCompleteQuiz}
        />
      )}

      {bookingSlot && (
        <BookInterviewModal
          slot={bookingSlot}
          onClose={() => setBookingSlot(null)}
          onBookConfirm={handleBookSlot}
        />
      )}

      {evaluatingSlot && (
        <SubmitFeedbackModal
          slot={evaluatingSlot}
          onClose={() => setEvaluatingSlot(null)}
          onSubmitFeedback={handleSubmitFeedback}
        />
      )}

      {showAddQuestionModal && (
        <AddQuestionModal
          onClose={() => setShowAddQuestionModal(false)}
          onAddQuestion={handleAddQuestion}
        />
      )}

      {showUploadMaterialModal && (
        <UploadMaterialModal
          onClose={() => setShowUploadMaterialModal(false)}
          onUploadMaterial={handleUploadMaterial}
        />
      )}

      {showCreateSlotModal && (
        <CreateSlotModal
          onClose={() => setShowCreateSlotModal(false)}
          onCreateSlot={handleCreateSlot}
        />
      )}
    </div>
  );
}
