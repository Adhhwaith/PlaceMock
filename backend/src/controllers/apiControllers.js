const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const {
  extractTextFromPdf,
  extractTopics,
  processDocumentAndRetrieveQuestions,
} = require('../utils/ragEngine');

// Try requiring models, but keep fallback active
let User, Question, StudyMaterial, Quiz, QuizAttempt, InterviewSlot, InterviewFeedback, Notification, PlacementDrive;
try {
  User = require('../models/User');
  Question = require('../models/Question');
  StudyMaterial = require('../models/StudyMaterial');
  Quiz = require('../models/Quiz');
  QuizAttempt = require('../models/QuizAttempt');
  InterviewSlot = require('../models/InterviewSlot');
  InterviewFeedback = require('../models/InterviewFeedback');
  Notification = require('../models/Notification');
  PlacementDrive = require('../models/PlacementDrive');
} catch (e) {
  console.warn('Models error:', e.message);
}

const {
  initialUsers,
  initialQuestions,
  generateTwentyQuestions,
  initialStudyMaterials,
  initialQuizzes,
  initialQuizAttempts,
  initialInterviewSlots,
  initialInterviewFeedback,
  initialNotifications,
  initialPlacementDrives,
} = require('../seed/mockDataStore');

// In-memory runtime state (synced with requests for instant responsiveness)
let memoryUsers = JSON.parse(JSON.stringify(initialUsers));
let memoryQuestions = [
  ...JSON.parse(JSON.stringify(initialQuestions)),
  ...generateTwentyQuestions('Core JavaScript & Web Architecture', 'Technical'),
  ...generateTwentyQuestions('Quantitative Aptitude Numerical Ability', 'Aptitude'),
  ...generateTwentyQuestions('Data Structures in Java & C++', 'Programming'),
  ...generateTwentyQuestions('Deductive Reasoning & Puzzle Solving', 'Logical Reasoning'),
  ...generateTwentyQuestions('Executive Behavioral & STAR Communication', 'Communication / HR'),
];
let memoryStudyMaterials = JSON.parse(JSON.stringify(initialStudyMaterials));
let memoryQuizzes = JSON.parse(JSON.stringify(initialQuizzes));
let memoryQuizAttempts = JSON.parse(JSON.stringify(initialQuizAttempts));
let memoryInterviewSlots = JSON.parse(JSON.stringify(initialInterviewSlots));
let memoryInterviewFeedback = JSON.parse(JSON.stringify(initialInterviewFeedback));
let memoryNotifications = JSON.parse(JSON.stringify(initialNotifications));
let memoryPlacementDrives = JSON.parse(JSON.stringify(initialPlacementDrives));

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'super_secret_placement_system_jwt_key_2026_spotify_style',
    { expiresIn: '30d' }
  );
};

// ================= MONGODB HYDRATION & SYNC =================
const isConnected = () => mongoose.connection && mongoose.connection.readyState === 1;

const syncFromMongoDB = async () => {
  if (!isConnected()) return;
  try {
    if (User) {
      const dbUsers = await User.find().lean();
      if (dbUsers.length > 0) memoryUsers = dbUsers;
    }
    if (Question) {
      const dbQuestions = await Question.find().lean();
      if (dbQuestions.length > 0) memoryQuestions = dbQuestions;
    }
    if (StudyMaterial) {
      const dbMaterials = await StudyMaterial.find().lean();
      if (dbMaterials.length > 0) memoryStudyMaterials = dbMaterials;
    }
    if (Quiz) {
      const dbQuizzes = await Quiz.find().lean();
      if (dbQuizzes.length > 0) memoryQuizzes = dbQuizzes;
    }
    if (InterviewSlot) {
      const dbSlots = await InterviewSlot.find().lean();
      if (dbSlots.length > 0) memoryInterviewSlots = dbSlots;
    }
    if (InterviewFeedback) {
      const dbFeedbacks = await InterviewFeedback.find().lean();
      if (dbFeedbacks.length > 0) memoryInterviewFeedback = dbFeedbacks;
    }
    if (QuizAttempt) {
      const dbAttempts = await QuizAttempt.find().lean();
      if (dbAttempts.length > 0) memoryQuizAttempts = dbAttempts;
    }
    if (PlacementDrive) {
      const dbDrives = await PlacementDrive.find().sort({ driveDate: 1 }).lean();
      if (dbDrives.length > 0) {
        memoryPlacementDrives = dbDrives;
      } else if (initialPlacementDrives && initialPlacementDrives.length > 0) {
        try {
          await PlacementDrive.insertMany(initialPlacementDrives);
          memoryPlacementDrives = JSON.parse(JSON.stringify(initialPlacementDrives));
        } catch (e) {}
      }
    }
  } catch (err) {
    console.warn('Sync from MongoDB warning:', err.message);
  }
};

mongoose.connection.on('connected', () => {
  syncFromMongoDB();
});
if (isConnected()) {
  syncFromMongoDB();
}

// ================= AUTH CONTROLLER =================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, message: 'Please provide an email address' });
    }

    const cleanEmail = email.trim().toLowerCase();
    let user = null;

    // Look up user strictly by email in MongoDB
    if (isConnected() && User) {
      user = await User.findOne({ email: cleanEmail });
    }
    // Fallback to in-memory store
    if (!user) {
      user = memoryUsers.find((u) => u.email && u.email.toLowerCase() === cleanEmail);
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'No account found with this email address' });
    }

    // Verify password if user has a password set and password is provided
    if (password && user.password) {
      let isMatch = user.password === password;
      if (!isMatch && user.matchPassword) {
        try {
          isMatch = await user.matchPassword(password);
        } catch (e) {}
      }
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid password. Please check your credentials.' });
      }
    }

    // Role is automatically detected from the registered user record
    const token = generateToken(user._id, user.role);

    const safeUser = user.toObject ? user.toObject() : { ...user };
    delete safeUser.password;

    res.json({
      success: true,
      token,
      user: safeUser, // contains detected role: 'STUDENT' | 'FACULTY' | 'PLACEMENT_OFFICER'
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const register = async (req, res) => {
  try {
    const { name, email, password, role, department, rollNumber, phone } = req.body;

    if (!['STUDENT', 'FACULTY', 'PLACEMENT_OFFICER'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role. Must be STUDENT, FACULTY, or PLACEMENT_OFFICER' });
    }

    if (isConnected() && User) {
      const existsInDb = await User.findOne({ email: email.toLowerCase() });
      if (existsInDb) {
        return res.status(400).json({ success: false, message: 'User already exists with this email' });
      }
    }

    const exists = memoryUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    const newUser = {
      _id: 'usr_' + Date.now(),
      name,
      email,
      password: password || 'password123',
      role,
      status: 'active',
      department: department || 'Master of Computer Applications',
      rollNumber: rollNumber || `MCA-${Math.floor(100 + Math.random() * 900)}`,
      phone: phone || '',
      cgpa: 8.5,
      bio: `Registered as ${role} in Placement Preparation Portal`,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&q=80',
    };

    if (isConnected() && User) {
      try {
        await User.create(newUser);
      } catch (dbErr) {
        console.warn('DB User create note:', dbErr.message);
      }
    }

    memoryUsers.push(newUser);

    const token = generateToken(newUser._id, newUser.role);
    const safeUser = { ...newUser };
    delete safeUser.password;

    res.status(201).json({
      success: true,
      token,
      user: safeUser,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getMe = async (req, res) => {
  let userId = req.user?.id || req.user?._id;
  if (!userId && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'super_secret_placement_system_jwt_key_2026_spotify_style'
      );
      userId = decoded.id;
    } catch (e) {}
  }

  let user = null;
  if (isConnected() && User && userId) {
    try {
      user = await User.findById(userId).lean();
    } catch (e) {}
  }
  if (!user && userId) {
    user = memoryUsers.find((u) => u._id === userId);
  }
  if (!user) {
    user = memoryUsers[0];
  }

  const safeUser = user ? { ...user } : {};
  delete safeUser.password;
  res.json({ success: true, user: safeUser });
};

const updateProfile = async (req, res) => {
  try {
    let userId = req.user?.id || req.user?._id;
    if (!userId && req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      try {
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(
          token,
          process.env.JWT_SECRET || 'super_secret_placement_system_jwt_key_2026_spotify_style'
        );
        userId = decoded.id;
      } catch (e) {}
    }
    if (!userId) {
      userId = req.body._id || req.body.id || req.query.userId;
    }

    const email = req.body.email ? req.body.email.toLowerCase() : null;

    let updatedDoc = null;
    if (isConnected() && User) {
      try {
        const filter = userId ? { _id: userId } : (email ? { email } : null);
        if (filter) {
          const updateData = { ...req.body };
          delete updateData._id;
          delete updateData.id;
          if (!updateData.password) delete updateData.password;

          updatedDoc = await User.findOneAndUpdate(filter, { $set: updateData }, { new: true }).lean();
        }
      } catch (e) {
        console.warn('DB updateProfile note:', e.message);
      }
    }

    // In-memory sync
    const idx = memoryUsers.findIndex(
      (u) => (userId && u._id === userId) || (email && u.email && u.email.toLowerCase() === email)
    );

    if (idx !== -1) {
      const updateData = { ...req.body };
      delete updateData._id;
      delete updateData.id;
      if (!updateData.password) delete updateData.password;

      memoryUsers[idx] = { ...memoryUsers[idx], ...updateData };
      const safe = { ...memoryUsers[idx] };
      delete safe.password;
      return res.json({ success: true, user: updatedDoc || safe });
    }

    if (updatedDoc) {
      const safe = { ...updatedDoc };
      delete safe.password;
      return res.json({ success: true, user: safe });
    }

    const fallbackUser = { ...req.body };
    delete fallbackUser.password;
    res.json({ success: true, user: fallbackUser });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= USER MANAGEMENT CONTROLLER (Placement Officer) =================
const getUsers = async (req, res) => {
  const { role, search } = req.query;
  let results = [];

  if (isConnected() && User) {
    try {
      const query = {};
      if (role) query.role = role;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
        ];
      }
      results = await User.find(query).select('-password').lean();
    } catch (e) {
      results = [];
    }
  }

  if (!results.length) {
    results = [...memoryUsers];
    if (role) results = results.filter((u) => u.role === role);
    if (search) {
      const s = search.toLowerCase();
      results = results.filter((u) => u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s));
    }
  }

  const safe = results.map((u) => {
    const copy = { ...u };
    delete copy.password;
    return copy;
  });
  res.json({ success: true, count: safe.length, users: safe });
};

const toggleUserStatus = async (req, res) => {
  const { id } = req.params;
  const user = memoryUsers.find((u) => u._id === id);
  if (user) {
    user.status = user.status === 'active' ? 'inactive' : 'active';
    if (isConnected() && User) {
      try {
        await User.findByIdAndUpdate(id, { status: user.status });
      } catch (e) {}
    }
    return res.json({ success: true, message: `User status changed to ${user.status}`, user });
  }
  res.status(404).json({ success: false, message: 'User not found' });
};

const updateUser = async (req, res) => {
  const { id } = req.params;
  if (isConnected() && User) {
    try {
      await User.findByIdAndUpdate(id, req.body);
    } catch (e) {}
  }
  const idx = memoryUsers.findIndex((u) => u._id === id);
  if (idx !== -1) {
    memoryUsers[idx] = { ...memoryUsers[idx], ...req.body };
    return res.json({ success: true, user: memoryUsers[idx] });
  }
  res.status(404).json({ success: false, message: 'User not found' });
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    let deletedFromDb = false;

    if (isConnected() && User) {
      try {
        const result = await User.deleteOne({
          $or: [{ _id: id }, { email: id }],
        });
        if (result && result.deletedCount > 0) {
          deletedFromDb = true;
        }
      } catch (dbErr) {
        console.warn('DB deleteUser warning:', dbErr.message);
      }
    }

    const prevCount = memoryUsers.length;
    memoryUsers = memoryUsers.filter((u) => u._id !== id && u.email !== id);
    const removedFromMemory = memoryUsers.length < prevCount;

    if (deletedFromDb || removedFromMemory) {
      return res.json({
        success: true,
        message: 'User permanently deleted from database and system.',
        userId: id,
        deletedFromDb,
      });
    }

    res.status(404).json({ success: false, message: 'User not found in system or database.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= QUESTION BANK CONTROLLER =================
const getQuestions = async (req, res) => {
  const { category, difficulty, status, isRagGenerated, search } = req.query;
  let list = [];

  if (isConnected() && Question) {
    try {
      const query = {};
      if (category) query.category = category;
      if (difficulty) query.difficulty = difficulty;
      if (status) query.status = status;
      if (isRagGenerated !== undefined) query.isRagGenerated = isRagGenerated === 'true';
      if (search) query.text = { $regex: search, $options: 'i' };
      list = await Question.find(query).lean();
    } catch (e) {
      list = [];
    }
  }

  if (!list.length) {
    list = [...memoryQuestions];
    if (category) list = list.filter((q) => q.category === category);
    if (difficulty) list = list.filter((q) => q.difficulty === difficulty);
    if (status) list = list.filter((q) => q.status === status);
    if (isRagGenerated !== undefined) {
      const boolVal = isRagGenerated === 'true';
      list = list.filter((q) => q.isRagGenerated === boolVal);
    }
    if (search) {
      const s = search.toLowerCase();
      list = list.filter((q) => q.text.toLowerCase().includes(s));
    }
  }

  res.json({
    success: true,
    count: list.length,
    questions: list,
  });
};

const createQuestion = async (req, res) => {
  try {
    const { text, category, difficulty, options, correctAnswer, explanation, tags } = req.body;
    const newQuestion = {
      _id: 'q_' + Date.now(),
      text,
      category,
      difficulty: difficulty || 'Medium',
      options: options || [
        { id: 'A', text: 'Option A' },
        { id: 'B', text: 'Option B' },
        { id: 'C', text: 'Option C' },
        { id: 'D', text: 'Option D' },
      ],
      correctAnswer: correctAnswer || 'A',
      explanation: explanation || '',
      isRagGenerated: false,
      status: 'approved',
      createdBy: req.user?.id || 'usr_faculty_01',
      tags: tags || [],
    };

    if (isConnected() && Question) {
      try {
        await Question.create(newQuestion);
      } catch (dbErr) {
        console.warn('DB Question.create warning:', dbErr.message);
      }
    }

    memoryQuestions.unshift(newQuestion);
    res.status(201).json({ success: true, question: newQuestion });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updateQuestion = async (req, res) => {
  const { id } = req.params;
  if (isConnected() && Question) {
    try {
      await Question.findByIdAndUpdate(id, req.body);
    } catch (e) {}
  }
  const idx = memoryQuestions.findIndex((q) => q._id === id);
  if (idx !== -1) {
    memoryQuestions[idx] = { ...memoryQuestions[idx], ...req.body };
    return res.json({ success: true, question: memoryQuestions[idx] });
  }
  res.status(404).json({ success: false, message: 'Question not found' });
};

const deleteQuestion = async (req, res) => {
  const { id } = req.params;
  if (isConnected() && Question) {
    try {
      await Question.findByIdAndDelete(id);
    } catch (e) {}
  }
  memoryQuestions = memoryQuestions.filter((q) => q._id !== id);
  res.json({ success: true, message: 'Question removed from question bank' });
};

const approveQuestion = async (req, res) => {
  const { id } = req.params;
  if (isConnected() && Question) {
    try {
      await Question.findByIdAndUpdate(id, { status: 'approved' });
    } catch (e) {}
  }
  const q = memoryQuestions.find((item) => item._id === id);
  if (q) {
    q.status = 'approved';
    return res.json({ success: true, message: 'Question approved and added to main Question Bank', question: q });
  }
  res.status(404).json({ success: false, message: 'Question not found' });
};

const rejectQuestion = async (req, res) => {
  const { id } = req.params;
  if (isConnected() && Question) {
    try {
      await Question.findByIdAndUpdate(id, { status: 'rejected' });
    } catch (e) {}
  }
  const q = memoryQuestions.find((item) => item._id === id);
  if (q) {
    q.status = 'rejected';
    return res.json({ success: true, message: 'Question rejected', question: q });
  }
  res.status(404).json({ success: false, message: 'Question not found' });
};

// ================= STUDY MATERIAL & RAG CONTROLLER =================
const getStudyMaterials = async (req, res) => {
  let list = [];
  if (isConnected() && StudyMaterial) {
    try {
      list = await StudyMaterial.find().sort({ createdAt: -1 }).lean();
    } catch (e) {
      list = [];
    }
  }
  if (!list.length) {
    list = memoryStudyMaterials;
  }
  res.json({
    success: true,
    materials: list,
  });
};

const uploadStudyMaterial = async (req, res) => {
  const { title, description, category, originalFileName, fileType, fileSize } = req.body;
  const newMaterial = {
    _id: 'sm_' + Date.now(),
    title: title || 'New Placement Study Document',
    description: description || 'Uploaded study guide for placement screening and RAG question generation.',
    category: category || 'Technical',
    originalFileName: originalFileName || 'Study_Guide_MCA.pdf',
    fileType: fileType || 'pdf',
    fileSize: fileSize || '2.1 MB',
    fileUrl: 'https://placement-portal.edu/docs/' + (originalFileName || 'doc.pdf'),
    uploadedBy: req.user?.id || 'usr_faculty_01',
    ragProcessed: false,
    extractedTopics: [],
    chunkCount: 0,
    processingSummary: 'Document ready. Click "Run RAG Extraction" to process semantic chunks and suggest questions.',
    suggestedQuestionsCount: 0,
    approvedQuestionsCount: 0,
  };

  if (isConnected() && StudyMaterial) {
    try {
      await StudyMaterial.create(newMaterial);
    } catch (e) {
      console.warn('DB StudyMaterial.create warning:', e.message);
    }
  }

  memoryStudyMaterials.unshift(newMaterial);
  res.status(201).json({ success: true, material: newMaterial });
};

/**
 * Upload a real PDF file, parse its text using pdf-parse, run RAG semantic extraction,
 * and generate multiple choice questions (MCQs) for placement evaluation.
 */
const uploadAndProcessPdf = async (req, res) => {
  try {
    let fileBuffer = null;
    let fileName = 'Uploaded_Placement_Document.pdf';
    let fileSizeStr = '1.2 MB';

    if (req.file) {
      fileBuffer = req.file.buffer;
      fileName = req.file.originalname || fileName;
      fileSizeStr = `${(req.file.size / (1024 * 1024)).toFixed(1)} MB`;
    } else if (req.body.fileBase64) {
      fileBuffer = Buffer.from(req.body.fileBase64, 'base64');
      fileName = req.body.fileName || fileName;
      fileSizeStr = `${(fileBuffer.length / (1024 * 1024)).toFixed(1)} MB`;
    } else if (req.body.text) {
      fileBuffer = Buffer.from(req.body.text, 'utf-8');
      fileName = req.body.fileName || 'Pasted_Study_Notes.txt';
      fileSizeStr = `${(fileBuffer.length / 1024).toFixed(1)} KB`;
    }

    if (!fileBuffer || fileBuffer.length === 0) {
      return res.status(400).json({ success: false, message: 'No PDF file or document data provided.' });
    }

    const title = req.body.title || fileName.replace(/\.[^/.]+$/, '').replace(/[_\\-]/g, ' ');
    const category = req.body.category || 'Technical';
    const description = req.body.description || `Faculty uploaded ${fileName} for RAG screening MCQ generation.`;

    // 1. Read & parse text from PDF or raw text payload
    let text = '';
    let pagesCount = 1;
    if (req.body.text) {
      text = req.body.text.trim();
    } else {
      const extracted = await extractTextFromPdf(fileBuffer);
      text = extracted.text;
      pagesCount = extracted.pagesCount;
    }
    console.log(`[RAG Engine] Successfully parsed "${fileName}": ${pagesCount} pages, ${text.length} chars`);

    // 2. Extract semantic placement topics
    const extractedTopics = extractTopics(text, category);

    // 3. Create StudyMaterial record
    const materialId = 'sm_' + Date.now();
    const facultyId = req.user?.id || req.user?._id || 'usr_faculty_01';

    const newMaterial = {
      _id: materialId,
      title,
      description,
      category,
      originalFileName: fileName,
      fileType: fileName.endsWith('.txt') ? 'txt' : 'pdf',
      fileSize: fileSizeStr,
      fileUrl: 'https://placement-portal.edu/docs/' + fileName,
      uploadedBy: facultyId,
      ragProcessed: true,
      processedAt: new Date().toISOString(),
      extractedTopics,
      chunkCount: Math.max(pagesCount, Math.ceil(text.length / 800)),
      processingSummary: `Parsed ${pagesCount} pages from "${fileName}". Extracted ${extractedTopics.length} placement topics and generated MCQs directly from document text.`,
      suggestedQuestionsCount: 0,
      approvedQuestionsCount: 0,
      extractedText: text.slice(0, 20000), // retain excerpt for RAG referencing
    };

    // 4. Process document: take some questions from within the uploaded document
    // AND retrieve similar-type questions using RAG and LLM!
    const { allQuestions, directQuestions, similarQuestions, isQuestionBankFormat } =
      await processDocumentAndRetrieveQuestions(text, title, category, materialId, facultyId);

    newMaterial.suggestedQuestionsCount = allQuestions.length;
    newMaterial.directQuestionsCount = directQuestions.length;
    newMaterial.similarQuestionsCount = similarQuestions.length;
    newMaterial.processingSummary = isQuestionBankFormat
      ? `Read Question Bank from "${fileName}". Extracted ${directQuestions.length} MCQs directly from document and synthesized ${similarQuestions.length} similar-type questions via RAG & LLM.`
      : `Parsed ${pagesCount} pages from "${fileName}". Generated ${directQuestions.length} questions from text and retrieved ${similarQuestions.length} similar questions via RAG & LLM.`;

    // Persist to MongoDB if connected
    if (isConnected()) {
      try {
        if (StudyMaterial) await StudyMaterial.create(newMaterial);
        if (Question) {
          for (const q of allQuestions) {
            await Question.create(q);
          }
        }
      } catch (dbErr) {
        console.warn('DB StudyMaterial/Question create warning:', dbErr.message);
      }
    }

    memoryStudyMaterials.unshift(newMaterial);
    memoryQuestions.unshift(...allQuestions);

    res.status(201).json({
      success: true,
      message: `Successfully read "${fileName}". Extracted ${directQuestions.length} questions from within the uploaded document and retrieved ${similarQuestions.length} similar-type questions via RAG LLM!`,
      material: newMaterial,
      suggestedQuestions: allQuestions,
      directQuestionsCount: directQuestions.length,
      similarQuestionsCount: similarQuestions.length,
      extractedTopics,
      pagesCount,
      isQuestionBankFormat,
    });
  } catch (err) {
    console.error('Error in uploadAndProcessPdf:', err);
    res.status(500).json({ success: false, message: 'Failed to process PDF: ' + err.message });
  }
};

// RAG Workflow execution on existing document
const triggerRagProcessing = async (req, res) => {
  const { id } = req.params;
  const material = memoryStudyMaterials.find((m) => m._id === id);
  if (!material) {
    return res.status(404).json({ success: false, message: 'Study material not found' });
  }

  const facultyId = req.user?.id || req.user?._id || 'usr_faculty_01';
  const textToUse = material.extractedText || material.description || material.title;

  // Extract topics & process questions (direct from document + similar via RAG/LLM)
  const extractedTopics = extractTopics(textToUse, material.category);
  const { allQuestions, directQuestions, similarQuestions } =
    await processDocumentAndRetrieveQuestions(
      textToUse,
      material.title,
      material.category,
      material._id,
      facultyId
    );

  material.ragProcessed = true;
  material.processedAt = new Date().toISOString();
  material.chunkCount = Math.max(material.chunkCount || 4, Math.ceil(textToUse.length / 800));
  material.extractedTopics = extractedTopics;
  material.suggestedQuestionsCount = (material.suggestedQuestionsCount || 0) + allQuestions.length;
  material.directQuestionsCount = (material.directQuestionsCount || 0) + directQuestions.length;
  material.similarQuestionsCount = (material.similarQuestionsCount || 0) + similarQuestions.length;
  material.processingSummary = `RAG semantic parsing analyzed document content. Extracted ${directQuestions.length} questions from document and synthesized ${similarQuestions.length} similar questions via RAG & LLM.`;

  if (isConnected()) {
    try {
      if (StudyMaterial) await StudyMaterial.findByIdAndUpdate(id, material);
      if (Question) {
        for (const q of allQuestions) {
          await Question.create(q);
        }
      }
    } catch (e) {}
  }

  memoryQuestions.unshift(...allQuestions);

  res.json({
    success: true,
    message: `RAG pipeline extracted ${directQuestions.length} questions from document and generated ${similarQuestions.length} similar questions via RAG LLM.`,
    material,
    suggestedQuestions: allQuestions,
    directQuestionsCount: directQuestions.length,
    similarQuestionsCount: similarQuestions.length,
  });
};

/**
 * Approve all pending RAG questions from a material and automatically
 * generate/publish a quiz for students to answer.
 */
const approveAllRagQuestions = async (req, res) => {
  try {
    const { id } = req.params;
    let approvedQuestions = [];

    // Update in-memory questions
    memoryQuestions.forEach((q) => {
      if (q.ragSourceDocument === id && q.status === 'pending_review') {
        q.status = 'approved';
        approvedQuestions.push(q);
      }
    });

    if (isConnected() && Question) {
      try {
        await Question.updateMany(
          { ragSourceDocument: id, status: 'pending_review' },
          { $set: { status: 'approved' } }
        );
      } catch (e) {}
    }

    // Update material counts
    const mat = memoryStudyMaterials.find((m) => m._id === id);
    if (mat) {
      mat.approvedQuestionsCount = (mat.approvedQuestionsCount || 0) + approvedQuestions.length;
      if (isConnected() && StudyMaterial) {
        try {
          await StudyMaterial.findByIdAndUpdate(id, {
            $set: { approvedQuestionsCount: mat.approvedQuestionsCount },
          });
        } catch (e) {}
      }
    }

    // Automatically create and publish a Quiz for students containing these questions
    let publishedQuiz = null;
    const allDocApproved = memoryQuestions.filter((q) => q.ragSourceDocument === id && q.status === 'approved');
    if (allDocApproved.length > 0) {
      const quizTitle = mat ? `${mat.title} - Placement Assessment` : 'RAG Document Assessment';
      const quizCategory = mat ? mat.category : 'Technical';
      publishedQuiz = {
        _id: 'quiz_' + Date.now(),
        title: quizTitle,
        description: `Assessment module generated from "${mat ? mat.title : 'Study PDF'}" for student practice.`,
        category: quizCategory,
        difficulty: 'Medium',
        totalQuestions: 20,
        durationMinutes: 30,
        totalMarks: 20,
        passMarks: 12,
        isPublished: true,
        createdBy: req.user?.id || 'usr_faculty_01',
        attemptsCount: 0,
        averageScore: 0,
        questions: allDocApproved.map((q) => q._id),
      };

      if (isConnected() && Quiz) {
        try {
          await Quiz.create(publishedQuiz);
        } catch (e) {}
      }
      memoryQuizzes.unshift(publishedQuiz);
    }

    res.json({
      success: true,
      message: `Approved ${approvedQuestions.length} questions and published a quiz for students!`,
      approvedCount: approvedQuestions.length,
      quiz: publishedQuiz,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= QUIZ CONTROLLER =================
const getQuizzes = async (req, res) => {
  const { category, isPublished } = req.query;
  let list = [];
  if (isConnected() && Quiz) {
    try {
      const q = {};
      if (category) q.category = category;
      if (isPublished !== undefined) q.isPublished = isPublished === 'true';
      list = await Quiz.find(q).lean();
    } catch (e) {
      list = [];
    }
  }
  if (!list.length) {
    list = [...memoryQuizzes];
    if (category) list = list.filter((q) => q.category === category);
    if (isPublished !== undefined) {
      const bool = isPublished === 'true';
      list = list.filter((q) => q.isPublished === bool);
    }
  }
  res.json({ success: true, count: list.length, quizzes: list });
};

const getQuizById = async (req, res) => {
  const { id } = req.params;
  const quiz = memoryQuizzes.find((q) => q._id === id);
  if (!quiz) {
    return res.status(404).json({ success: false, message: 'Quiz not found' });
  }

  // Ensure each quiz returns 20 questions as requested
  let relevantQuestions = memoryQuestions.filter(
    (q) => q.category === quiz.category && q.status === 'approved'
  );

  // If fewer than 20 exist for this category, pad with generated 20 questions
  if (relevantQuestions.length < 20) {
    const padded = generateTwentyQuestions(quiz.title, quiz.category);
    relevantQuestions = [...relevantQuestions, ...padded].slice(0, 20);
  } else {
    relevantQuestions = relevantQuestions.slice(0, 20);
  }

  res.json({
    success: true,
    quiz: {
      ...quiz,
      questions: relevantQuestions,
      totalQuestions: 20,
    },
  });
};

const createQuiz = async (req, res) => {
  const { title, description, category, difficulty, durationMinutes, isPublished, questionIds } = req.body;
  const newQuiz = {
    _id: 'quiz_' + Date.now(),
    title,
    description: description || 'Placement training assessment module',
    category,
    difficulty: difficulty || 'Medium',
    totalQuestions: 20, // Requirement: each quiz must contain 20 questions
    durationMinutes: Number(durationMinutes) || 30,
    totalMarks: 20,
    passMarks: 12,
    isPublished: isPublished !== undefined ? isPublished : true,
    createdBy: req.user?.id || 'usr_faculty_01',
    attemptsCount: 0,
    averageScore: 0,
    questions: (questionIds && questionIds.length) ? questionIds : memoryQuestions.filter((q) => q.category === category).slice(0, 20).map((q) => q._id),
  };

  if (isConnected() && Quiz) {
    try {
      await Quiz.create(newQuiz);
    } catch (e) {
      console.warn('DB Quiz.create warning:', e.message);
    }
  }

  memoryQuizzes.unshift(newQuiz);
  res.status(201).json({ success: true, quiz: newQuiz });
};

const toggleQuizPublish = async (req, res) => {
  const { id } = req.params;
  const quiz = memoryQuizzes.find((q) => q._id === id);
  if (quiz) {
    quiz.isPublished = !quiz.isPublished;
    if (isConnected() && Quiz) {
      try {
        await Quiz.findByIdAndUpdate(id, { isPublished: quiz.isPublished });
      } catch (e) {}
    }
    return res.json({ success: true, quiz, message: `Quiz is now ${quiz.isPublished ? 'Published' : 'Unpublished'}` });
  }
  res.status(404).json({ success: false, message: 'Quiz not found' });
};

const submitQuizAttempt = async (req, res) => {
  try {
    const { id } = req.params;
    const { answers, timeTakenSeconds } = req.body; // answers = [{ questionId, selectedOption, correctOption }]
    const quiz = memoryQuizzes.find((q) => q._id === id);

    let correctCount = 0;
    let wrongCount = 0;
    const totalQuestions = 20;

    (answers || []).forEach((a) => {
      if (a.selectedOption === a.correctOption) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const score = correctCount;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = percentage >= 60;

    const attempt = {
      _id: 'att_' + Date.now(),
      studentId: req.user?.id || 'usr_student_01',
      studentName: req.user?.name || 'Adwait Sharma',
      quizId: id,
      quizTitle: quiz ? quiz.title : 'Placement Assessment Quiz',
      category: quiz ? quiz.category : 'Technical',
      score,
      totalQuestions,
      correctCount,
      wrongCount,
      percentage,
      passed,
      timeTakenSeconds: timeTakenSeconds || 900,
      submittedAt: new Date().toISOString(),
      answers,
    };

    if (isConnected() && QuizAttempt) {
      try {
        await QuizAttempt.create(attempt);
      } catch (e) {
        console.warn('DB QuizAttempt.create warning:', e.message);
      }
    }

    memoryQuizAttempts.unshift(attempt);

    // Update quiz stats
    if (quiz) {
      quiz.attemptsCount = (quiz.attemptsCount || 0) + 1;
      quiz.averageScore = Number(
        (((quiz.averageScore || 15) * (quiz.attemptsCount - 1) + score) / quiz.attemptsCount).toFixed(1)
      );
      if (isConnected() && Quiz) {
        try {
          await Quiz.findByIdAndUpdate(id, {
            attemptsCount: quiz.attemptsCount,
            averageScore: quiz.averageScore,
          });
        } catch (e) {}
      }
    }

    res.status(201).json({
      success: true,
      message: 'Quiz submitted successfully',
      attempt,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getStudentQuizAttempts = async (req, res) => {
  const studentId = req.user?.id || req.query.studentId || 'usr_student_01';
  let attempts = [];
  if (isConnected() && QuizAttempt) {
    try {
      attempts = await QuizAttempt.find({ studentId }).sort({ createdAt: -1 }).lean();
    } catch (e) {
      attempts = [];
    }
  }
  if (!attempts.length) {
    attempts = memoryQuizAttempts.filter((a) => a.studentId === studentId);
  }
  res.json({ success: true, count: attempts.length, attempts });
};

// ================= INTERVIEW CONTROLLER (Placement Officer & Student) =================
const getInterviewSlots = async (req, res) => {
  const { status, isBooked } = req.query;
  let list = [];
  if (isConnected() && InterviewSlot) {
    try {
      const q = {};
      if (status) q.status = status;
      if (isBooked !== undefined) q.isBooked = isBooked === 'true';
      list = await InterviewSlot.find(q).lean();
    } catch (e) {
      list = [];
    }
  }
  if (!list.length) {
    list = [...memoryInterviewSlots];
    if (status) list = list.filter((s) => s.status === status);
    if (isBooked !== undefined) {
      const bool = isBooked === 'true';
      list = list.filter((s) => s.isBooked === bool);
    }
  }
  res.json({ success: true, count: list.length, slots: list });
};

const createInterviewSlot = async (req, res) => {
  const { title, interviewType, date, startTime, endTime, venue, meetingLink, interviewerName } = req.body;
  const faculty = req.user && req.user.role === 'FACULTY' 
    ? req.user 
    : (memoryUsers.find((u) => u.role === 'FACULTY') || memoryUsers[1]);
  const interviewer = interviewerName || (faculty ? `${faculty.name} (Faculty Interviewer)` : 'Dr. Ramesh Kulkarni (Faculty Interviewer)');

  const newSlot = {
    _id: 'slot_' + Date.now(),
    facultyId: req.user?.id || faculty?._id || 'usr_faculty_01',
    placementOfficerId: req.user?.id || 'usr_faculty_01',
    interviewerName: interviewer,
    title: title || 'Faculty Mock Interview Slot',
    interviewType: interviewType || 'Technical Mock',
    date: date || '2026-10-15',
    startTime: startTime || '11:00 AM',
    endTime: endTime || '11:45 AM',
    venue: venue || 'Faculty Department Lab / Online',
    meetingLink: meetingLink || 'https://meet.google.com/pmk-faculty-mock',
    status: 'available',
    isBooked: false,
    bookedBy: null,
    feedbackSubmitted: false,
  };

  if (isConnected() && InterviewSlot) {
    try {
      await InterviewSlot.create(newSlot);
    } catch (e) {
      console.warn('DB InterviewSlot.create warning:', e.message);
    }
  }

  memoryInterviewSlots.unshift(newSlot);
  res.status(201).json({ success: true, slot: newSlot });
};

const bookInterviewSlot = async (req, res) => {
  const { id } = req.params;
  const { studentNotes } = req.body;
  const studentId = req.user?.id || 'usr_student_01';
  const student = memoryUsers.find((u) => u._id === studentId);

  const slot = memoryInterviewSlots.find((s) => s._id === id);
  if (!slot) {
    return res.status(404).json({ success: false, message: 'Interview slot not found' });
  }
  if (slot.isBooked) {
    return res.status(400).json({ success: false, message: 'Slot has already been booked by another student' });
  }

  slot.isBooked = true;
  slot.status = 'booked';
  slot.bookedBy = studentId;
  slot.bookedByName = student?.name || 'Student Candidate';
  slot.bookedAt = new Date().toISOString();
  slot.studentNotes = studentNotes || '';

  if (isConnected() && InterviewSlot) {
    try {
      await InterviewSlot.findByIdAndUpdate(id, {
        isBooked: true,
        status: 'booked',
        bookedBy: studentId,
        bookedByName: slot.bookedByName,
        bookedAt: slot.bookedAt,
        studentNotes: slot.studentNotes,
      });
    } catch (e) {}
  }

  // Add notification
  const notif = {
    _id: 'notif_' + Date.now(),
    userId: studentId,
    title: 'Mock Interview Slot Booked',
    message: `Your ${slot.interviewType} is confirmed for ${slot.date} at ${slot.startTime}.`,
    type: 'interview',
    isRead: false,
    link: '/interviews',
    createdAt: new Date().toISOString(),
  };

  if (isConnected() && Notification) {
    try {
      await Notification.create(notif);
    } catch (e) {}
  }

  memoryNotifications.unshift(notif);

  res.json({ success: true, message: 'Interview slot successfully booked!', slot });
};

const updateSlotStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const slot = memoryInterviewSlots.find((s) => s._id === id);
  if (slot) {
    slot.status = status;
    if (isConnected() && InterviewSlot) {
      try {
        await InterviewSlot.findByIdAndUpdate(id, { status });
      } catch (e) {}
    }
    return res.json({ success: true, slot });
  }
  res.status(404).json({ success: false, message: 'Slot not found' });
};

// ================= INTERVIEW FEEDBACK CONTROLLER =================
const submitInterviewFeedback = async (req, res) => {
  try {
    const {
      interviewSlotId,
      studentId,
      technicalScore,
      communicationScore,
      confidenceScore,
      problemSolvingScore,
      overallScore,
      strengths,
      areasForImprovement,
      comments,
      recommendation,
      facultyId,
      interviewerName,
    } = req.body;

    const student = memoryUsers.find((u) => u._id === studentId) || memoryUsers[0];
    const faculty = (facultyId && memoryUsers.find((u) => u._id === facultyId))
      || (req.user && req.user.role === 'FACULTY' ? req.user : null)
      || memoryUsers.find((u) => u.role === 'FACULTY')
      || memoryUsers[1];
    const slot = memoryInterviewSlots.find((s) => s._id === interviewSlotId);

    const resolvedInterviewerName = interviewerName || (faculty ? `${faculty.name} (Faculty Interviewer)` : 'Dr. Ramesh Kulkarni (Faculty Interviewer)');

    const feedback = {
      _id: 'fb_' + Date.now(),
      interviewSlotId,
      studentId: student._id,
      studentName: student.name,
      facultyId: faculty?._id || 'usr_faculty_01',
      placementOfficerId: faculty?._id || 'usr_faculty_01',
      interviewerName: resolvedInterviewerName,
      interviewType: slot ? slot.interviewType : 'Technical Mock',
      date: slot ? slot.date : new Date().toISOString().split('T')[0],
      technicalScore: Number(technicalScore) || 85,
      communicationScore: Number(communicationScore) || 80,
      confidenceScore: Number(confidenceScore) || 85,
      problemSolvingScore: Number(problemSolvingScore) || 80,
      overallScore: Number(overallScore) || 83,
      strengths: strengths || '',
      areasForImprovement: areasForImprovement || '',
      comments: comments || 'Good overall performance. Continue solving placement coding rounds.',
      recommendation: recommendation || 'Good / Minor Refinements Needed',
      createdAt: new Date().toISOString(),
    };

    if (isConnected() && InterviewFeedback) {
      try {
        await InterviewFeedback.create(feedback);
      } catch (e) {
        console.warn('DB InterviewFeedback.create warning:', e.message);
      }
    }

    memoryInterviewFeedback.unshift(feedback);

    if (slot) {
      slot.feedbackSubmitted = true;
      slot.status = 'completed';
      if (isConnected() && InterviewSlot) {
        try {
          await InterviewSlot.findByIdAndUpdate(slot._id, {
            feedbackSubmitted: true,
            status: 'completed',
          });
        } catch (e) {}
      }
    }

    // Notify student
    const notif = {
      _id: 'notif_' + Date.now(),
      userId: student._id,
      title: 'Mock Interview Evaluation Received',
      message: `${resolvedInterviewerName} submitted your feedback. Overall Score: ${feedback.overallScore}/100.`,
      type: 'feedback',
      isRead: false,
      link: '/feedback',
      createdAt: new Date().toISOString(),
    };

    if (isConnected() && Notification) {
      try {
        await Notification.create(notif);
      } catch (e) {}
    }

    memoryNotifications.unshift(notif);

    res.status(201).json({ success: true, message: 'Feedback submitted successfully', feedback });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getStudentFeedback = async (req, res) => {
  const studentId = req.params.studentId || req.user?.id || 'usr_student_01';
  let list = [];
  if (isConnected() && InterviewFeedback) {
    try {
      list = await InterviewFeedback.find({ studentId }).sort({ createdAt: -1 }).lean();
    } catch (e) {
      list = [];
    }
  }
  if (!list.length) {
    list = memoryInterviewFeedback.filter((f) => f.studentId === studentId);
  }
  res.json({ success: true, count: list.length, feedbacks: list });
};

const getAllFeedbacks = async (req, res) => {
  let list = [];
  if (isConnected() && InterviewFeedback) {
    try {
      list = await InterviewFeedback.find().sort({ createdAt: -1 }).lean();
    } catch (e) {
      list = [];
    }
  }
  if (!list.length) {
    list = memoryInterviewFeedback;
  }
  res.json({ success: true, count: list.length, feedbacks: list });
};

// ================= PLACEMENT DRIVES CONTROLLER =================
const getPlacementDrives = async (req, res) => {
  const { status, search } = req.query;
  let list = [];
  if (isConnected() && PlacementDrive) {
    try {
      const q = {};
      if (status && status !== 'ALL') q.status = status;
      if (search) {
        q.$or = [
          { companyName: { $regex: search, $options: 'i' } },
          { designation: { $regex: search, $options: 'i' } },
        ];
      }
      list = await PlacementDrive.find(q).sort({ driveDate: 1 }).lean();
    } catch (e) {
      list = [];
    }
  }
  if (!list.length) {
    list = [...memoryPlacementDrives];
    if (status && status !== 'ALL') list = list.filter((d) => d.status === status);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(
        (d) =>
          (d.companyName && d.companyName.toLowerCase().includes(s)) ||
          (d.designation && d.designation.toLowerCase().includes(s))
      );
    }
  }
  res.json({ success: true, count: list.length, drives: list });
};

const createPlacementDrive = async (req, res) => {
  try {
    const {
      companyName,
      companyLogo,
      designation,
      packageCtc,
      driveDate,
      registrationDeadline,
      eligibility,
      location,
      jobType,
      description,
      selectionRounds,
      status,
    } = req.body;

    const newDrive = {
      _id: 'drive_' + Date.now(),
      companyName: companyName || 'Campus Hiring Partner',
      companyLogo: companyLogo || '',
      designation: designation || 'Software Engineer',
      packageCtc: packageCtc || '₹8 - 14 LPA',
      driveDate: driveDate || new Date().toISOString().split('T')[0],
      registrationDeadline: registrationDeadline || '',
      eligibility: eligibility || 'CGPA >= 7.0, MCA / B.Tech CSE, No active backlogs',
      location: location || 'Bengaluru / Hyderabad',
      jobType: jobType || 'Full Time',
      description: description || 'Upcoming campus placement drive for engineering talent.',
      selectionRounds: Array.isArray(selectionRounds)
        ? selectionRounds
        : ['Online Assessment', 'Technical Round', 'HR Interview'],
      status: status || 'REGISTRATIONS_OPEN',
      registeredStudents: [],
      createdBy: req.user?.name ? `${req.user.name} (Placement Officer)` : 'Central Placement Cell HQ',
      createdAt: new Date().toISOString(),
    };

    if (isConnected() && PlacementDrive) {
      try {
        await PlacementDrive.create(newDrive);
      } catch (e) {
        console.warn('DB PlacementDrive.create note:', e.message);
      }
    }

    memoryPlacementDrives.unshift(newDrive);

    // Notify students
    const notif = {
      _id: 'notif_' + Date.now(),
      userId: 'usr_student_01',
      title: `Upcoming Placement Drive: ${newDrive.companyName}`,
      message: `${newDrive.companyName} is hiring for ${newDrive.designation} (${newDrive.packageCtc}). Drive Date: ${newDrive.driveDate}.`,
      type: 'drive',
      isRead: false,
      link: '/placement-drives',
      createdAt: new Date().toISOString(),
    };
    if (isConnected() && Notification) {
      try {
        await Notification.create(notif);
      } catch (e) {}
    }
    memoryNotifications.unshift(notif);

    res.status(201).json({ success: true, message: 'Placement drive published successfully', drive: newDrive });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const updatePlacementDrive = async (req, res) => {
  const { id } = req.params;
  if (isConnected() && PlacementDrive) {
    try {
      await PlacementDrive.findByIdAndUpdate(id, req.body);
    } catch (e) {}
  }
  const idx = memoryPlacementDrives.findIndex((d) => d._id === id);
  if (idx !== -1) {
    memoryPlacementDrives[idx] = { ...memoryPlacementDrives[idx], ...req.body };
    return res.json({ success: true, drive: memoryPlacementDrives[idx] });
  }
  res.status(404).json({ success: false, message: 'Placement drive not found' });
};

const deletePlacementDrive = async (req, res) => {
  const { id } = req.params;
  let deletedFromDb = false;
  if (isConnected() && PlacementDrive) {
    try {
      const resDb = await PlacementDrive.deleteOne({ _id: id });
      if (resDb && resDb.deletedCount > 0) deletedFromDb = true;
    } catch (e) {}
  }
  const prevLen = memoryPlacementDrives.length;
  memoryPlacementDrives = memoryPlacementDrives.filter((d) => d._id !== id);
  if (deletedFromDb || memoryPlacementDrives.length < prevLen) {
    return res.json({ success: true, message: 'Placement drive permanently deleted from database', id });
  }
  res.status(404).json({ success: false, message: 'Placement drive not found' });
};

const registerForPlacementDrive = async (req, res) => {
  const { id } = req.params;
  const studentId = req.user?.id || req.body.studentId || 'usr_student_01';
  const drive = memoryPlacementDrives.find((d) => d._id === id);
  if (!drive) {
    return res.status(404).json({ success: false, message: 'Placement drive not found' });
  }

  if (!drive.registeredStudents) drive.registeredStudents = [];
  const already = drive.registeredStudents.includes(studentId);
  if (already) {
    drive.registeredStudents = drive.registeredStudents.filter((s) => s !== studentId);
  } else {
    drive.registeredStudents.push(studentId);
  }

  if (isConnected() && PlacementDrive) {
    try {
      await PlacementDrive.findByIdAndUpdate(id, { registeredStudents: drive.registeredStudents });
    } catch (e) {}
  }

  res.json({
    success: true,
    message: already ? 'Registration cancelled' : `Successfully registered for ${drive.companyName} drive!`,
    isRegistered: !already,
    registeredCount: drive.registeredStudents.length,
  });
};

// ================= ANALYTICS & DASHBOARD CONTROLLER =================
const getStudentDashboard = async (req, res) => {
  const studentId = req.user?.id || 'usr_student_01';
  const studentAttempts = memoryQuizAttempts.filter((a) => a.studentId === studentId);
  const studentFeedbacks = memoryInterviewFeedback.filter((f) => f.studentId === studentId);
  const bookedSlots = memoryInterviewSlots.filter((s) => s.bookedBy === studentId && s.status === 'booked');

  const avgQuizScore = studentAttempts.length
    ? Math.round(studentAttempts.reduce((acc, curr) => acc + curr.percentage, 0) / studentAttempts.length)
    : 85;

  const avgInterviewScore = studentFeedbacks.length
    ? Math.round(studentFeedbacks.reduce((acc, curr) => acc + curr.overallScore, 0) / studentFeedbacks.length)
    : 87;

  const overallAvg = Math.round((avgQuizScore + avgInterviewScore) / 2);

  res.json({
    success: true,
    stats: {
      quizScoreAvg: `${avgQuizScore}%`,
      mockInterviewsCount: studentFeedbacks.length + bookedSlots.length,
      averagePerformance: `${overallAvg}%`,
      upcomingInterview: bookedSlots[0] || null,
      completedInterviewsCount: studentFeedbacks.length,
      totalQuizzesAttempted: studentAttempts.length,
    },
    recentQuizResults: studentAttempts.slice(0, 5),
    upcomingInterviews: bookedSlots,
    categories: [
      { name: 'Aptitude', count: 18, attempted: 1, readiness: '80%' },
      { name: 'Technical', count: 24, attempted: 2, readiness: '88%' },
      { name: 'Programming', count: 22, attempted: 1, readiness: '85%' },
      { name: 'Logical Reasoning', count: 16, attempted: 1, readiness: '95%' },
      { name: 'Communication / HR', count: 15, attempted: 0, readiness: '84%' },
    ],
  });
};

const getFacultyDashboard = async (req, res) => {
  const totalQuestions = memoryQuestions.length;
  const approvedQuestions = memoryQuestions.filter((q) => q.status === 'approved').length;
  const pendingRagQuestions = memoryQuestions.filter((q) => q.status === 'pending_review').length;
  const totalQuizzes = memoryQuizzes.length;
  const totalStudents = memoryUsers.filter((u) => u.role === 'STUDENT').length;
  const totalAttempts = memoryQuizAttempts.length;

  res.json({
    success: true,
    stats: {
      totalQuizzes,
      totalQuestions,
      approvedQuestions,
      pendingRagQuestions,
      studentParticipation: totalAttempts,
      averageQuizPerformance: '78.4%',
      totalStudyMaterials: memoryStudyMaterials.length,
    },
    recentActivity: [
      { id: 1, action: 'Quiz Created', text: 'Published "Full Stack Web Assessment" (20 questions)', time: '2 hours ago' },
      { id: 2, action: 'RAG Ingestion', text: 'Processed "MERN_Distributed_Systems_2026.pdf" into 38 semantic chunks', time: 'Yesterday' },
      { id: 3, action: 'Question Approved', text: 'Approved RAG question on MongoDB Shard Keys', time: '1 day ago' },
    ],
    categoryBreakdown: {
      Aptitude: memoryQuestions.filter((q) => q.category === 'Aptitude').length,
      Technical: memoryQuestions.filter((q) => q.category === 'Technical').length,
      Programming: memoryQuestions.filter((q) => q.category === 'Programming').length,
      'Logical Reasoning': memoryQuestions.filter((q) => q.category === 'Logical Reasoning').length,
      'Communication / HR': memoryQuestions.filter((q) => q.category === 'Communication / HR').length,
    },
  });
};

const getPlacementOfficerDashboard = async (req, res) => {
  const students = memoryUsers.filter((u) => u.role === 'STUDENT');
  const faculty = memoryUsers.filter((u) => u.role === 'FACULTY');
  const totalQuizzes = memoryQuizzes.length;
  const upcomingInterviews = memoryInterviewSlots.filter((s) => s.status === 'booked').length;
  const completedInterviews = memoryInterviewFeedback.length;

  res.json({
    success: true,
    stats: {
      totalStudents: students.length + 128, // Scaled for placement drive stats
      totalFaculty: faculty.length + 12,
      totalQuizzes: totalQuizzes,
      upcomingInterviews: upcomingInterviews,
      completedInterviews: completedInterviews + 42,
      placementReadinessRate: '88.5%',
    },
    upcomingSlots: memoryInterviewSlots.filter((s) => s.status === 'booked'),
    recentFeedback: memoryInterviewFeedback.slice(0, 5),
    performanceTrends: [
      { month: 'Jul', avgQuiz: 72, avgInterview: 74 },
      { month: 'Aug', avgQuiz: 76, avgInterview: 78 },
      { month: 'Sep', avgQuiz: 82, avgInterview: 84 },
      { month: 'Oct', avgQuiz: 86, avgInterview: 87 },
    ],
  });
};

const getLeaderboard = async (req, res) => {
  const quizLeaderboard = [
    { rank: 1, name: 'Priya Nair', rollNumber: 'MCA-2024-019', score: '96%', quizzesTaken: 8, badge: 'Gold Scholar' },
    { rank: 2, name: 'Adwait Sharma', rollNumber: 'MCA-2024-042', score: '92%', quizzesTaken: 7, badge: 'Silver Scholar' },
    { rank: 3, name: 'Rohan Deshmukh', rollNumber: 'MCA-2024-031', score: '89%', quizzesTaken: 6, badge: 'Bronze Scholar' },
    { rank: 4, name: 'Ananya Iyer', rollNumber: 'MCA-2024-008', score: '87%', quizzesTaken: 7, badge: 'Top 5%' },
    { rank: 5, name: 'Karthik Raja', rollNumber: 'MCA-2024-055', score: '85%', quizzesTaken: 5, badge: 'Top 10%' },
  ];

  const interviewLeaderboard = [
    { rank: 1, name: 'Adwait Sharma', rollNumber: 'MCA-2024-042', score: '87/100', rating: 'Day-1 Ready', interviewer: 'Prof. Vikram Malhotra' },
    { rank: 2, name: 'Priya Nair', rollNumber: 'MCA-2024-019', score: '86/100', rating: 'Day-1 Ready', interviewer: 'Prof. Vikram Malhotra' },
    { rank: 3, name: 'Siddharth Rao', rollNumber: 'MCA-2024-012', score: '82/100', rating: 'Good', interviewer: 'Prof. Vikram Malhotra' },
    { rank: 4, name: 'Meera Menon', rollNumber: 'MCA-2024-027', score: '80/100', rating: 'Good', interviewer: 'Prof. Vikram Malhotra' },
  ];

  res.json({
    success: true,
    quizLeaderboard,
    interviewLeaderboard,
  });
};

const getNotifications = async (req, res) => {
  let list = [];
  if (isConnected() && Notification) {
    try {
      list = await Notification.find().sort({ createdAt: -1 }).limit(20).lean();
    } catch (e) {
      list = [];
    }
  }
  if (!list.length) {
    list = memoryNotifications;
  }
  res.json({ success: true, notifications: list });
};

module.exports = {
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
  // Question Bank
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
  // Dashboards & Analytics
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
};
