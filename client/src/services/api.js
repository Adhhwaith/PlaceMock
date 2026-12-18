// API Service Layer for Smart Placement Training & Mock Interview System
const API_BASE = 'http://localhost:5000/api';

export const apiService = {
  // System Health & Database Status
  async getHealth() {
    try {
      const res = await fetch(`${API_BASE}/health`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Auth
  async login(email, password) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      return await res.json();
    } catch (err) {
      console.warn('API offline fallback for login:', err.message);
      return null;
    }
  },

  async register(userData) {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      return await res.json();
    } catch (err) {
      console.warn('API offline fallback for register:', err.message);
      return null;
    }
  },

  async getMe() {
    try {
      const token = localStorage.getItem('placemock_token');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch(`${API_BASE}/auth/me`, { headers });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async updateProfile(profileData) {
    try {
      const token = localStorage.getItem('placemock_token');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch(`${API_BASE}/auth/profile`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(profileData),
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Users (Placement Officer)
  async getUsers(role, search) {
    try {
      const params = new URLSearchParams();
      if (role) params.append('role', role);
      if (search) params.append('search', search);
      const res = await fetch(`${API_BASE}/users?${params.toString()}`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async toggleUserStatus(id) {
    try {
      const res = await fetch(`${API_BASE}/users/${id}/status`, { method: 'PATCH' });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async deleteUser(id) {
    try {
      const res = await fetch(`${API_BASE}/users/${id}`, { method: 'DELETE' });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  // Question Bank
  async getQuestions(category, difficulty, status, isRagGenerated, search) {
    try {
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (difficulty) params.append('difficulty', difficulty);
      if (status) params.append('status', status);
      if (isRagGenerated !== undefined) params.append('isRagGenerated', isRagGenerated);
      if (search) params.append('search', search);
      const res = await fetch(`${API_BASE}/questions?${params.toString()}`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async createQuestion(questionData) {
    try {
      const res = await fetch(`${API_BASE}/questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(questionData),
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async approveQuestion(id) {
    try {
      const res = await fetch(`${API_BASE}/questions/${id}/approve`, { method: 'PATCH' });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async deleteQuestion(id) {
    try {
      const res = await fetch(`${API_BASE}/questions/${id}`, { method: 'DELETE' });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Study Materials & RAG
  async getStudyMaterials() {
    try {
      const res = await fetch(`${API_BASE}/study-materials`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async uploadStudyMaterial(materialData) {
    try {
      const res = await fetch(`${API_BASE}/study-materials`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(materialData),
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async triggerRagProcess(materialId) {
    try {
      const res = await fetch(`${API_BASE}/study-materials/${materialId}/rag-process`, {
        method: 'POST',
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async uploadPdfMaterial(formData) {
    try {
      const token = localStorage.getItem('placemock_token');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch(`${API_BASE}/study-materials/upload-pdf`, {
        method: 'POST',
        headers,
        body: formData,
      });
      return await res.json();
    } catch (err) {
      console.error('uploadPdfMaterial API error:', err);
      return null;
    }
  },

  async approveAllRagQuestions(materialId) {
    try {
      const token = localStorage.getItem('placemock_token');
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch(`${API_BASE}/study-materials/${materialId}/approve-all`, {
        method: 'POST',
        headers,
      });
      return await res.json();
    } catch (err) {
      console.error('approveAllRagQuestions API error:', err);
      return null;
    }
  },

  // Quizzes
  async getQuizzes(category) {
    try {
      const params = category ? `?category=${encodeURIComponent(category)}` : '';
      const res = await fetch(`${API_BASE}/quizzes${params}`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getQuizById(id) {
    try {
      const res = await fetch(`${API_BASE}/quizzes/${id}`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async createQuiz(quizData) {
    try {
      const res = await fetch(`${API_BASE}/quizzes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quizData),
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async toggleQuizPublish(id) {
    try {
      const res = await fetch(`${API_BASE}/quizzes/${id}/publish`, { method: 'PATCH' });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async submitQuizAttempt(quizId, attemptData) {
    try {
      const res = await fetch(`${API_BASE}/quizzes/${quizId}/attempt`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attemptData),
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getQuizAttempts() {
    try {
      const res = await fetch(`${API_BASE}/quiz-attempts`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Mock Interview Slots
  async getInterviewSlots(status) {
    try {
      const params = status ? `?status=${status}` : '';
      const res = await fetch(`${API_BASE}/interviews/slots${params}`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async createInterviewSlot(slotData) {
    try {
      const res = await fetch(`${API_BASE}/interviews/slots`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(slotData),
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async bookInterviewSlot(slotId, bookingData) {
    try {
      const res = await fetch(`${API_BASE}/interviews/slots/${slotId}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Feedback
  async submitFeedback(feedbackData) {
    try {
      const res = await fetch(`${API_BASE}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackData),
      });
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getStudentFeedback(studentId) {
    try {
      const res = await fetch(`${API_BASE}/feedback/student/${studentId}`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getAllFeedbacks() {
    try {
      const res = await fetch(`${API_BASE}/feedback/all`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Dashboards & Analytics
  async getStudentDashboard() {
    try {
      const res = await fetch(`${API_BASE}/analytics/student`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getFacultyDashboard() {
    try {
      const res = await fetch(`${API_BASE}/analytics/faculty`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getPlacementOfficerDashboard() {
    try {
      const res = await fetch(`${API_BASE}/analytics/placement-officer`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getLeaderboard() {
    try {
      const res = await fetch(`${API_BASE}/analytics/leaderboard`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getNotifications() {
    try {
      const res = await fetch(`${API_BASE}/notifications`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Placement Drives
  async getPlacementDrives(status, search) {
    try {
      const params = new URLSearchParams();
      if (status) params.append('status', status);
      if (search) params.append('search', search);
      const res = await fetch(`${API_BASE}/drives?${params.toString()}`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async createPlacementDrive(driveData) {
    try {
      const res = await fetch(`${API_BASE}/drives`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(driveData),
      });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  async updatePlacementDrive(id, driveData) {
    try {
      const res = await fetch(`${API_BASE}/drives/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(driveData),
      });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  async deletePlacementDrive(id) {
    try {
      const res = await fetch(`${API_BASE}/drives/${id}`, { method: 'DELETE' });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },

  async registerForPlacementDrive(id, studentId) {
    try {
      const res = await fetch(`${API_BASE}/drives/${id}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId }),
      });
      return await res.json();
    } catch (err) {
      return { success: false, message: err.message };
    }
  },
};
