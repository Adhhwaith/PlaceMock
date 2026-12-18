require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Question = require('../models/Question');
const StudyMaterial = require('../models/StudyMaterial');
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const InterviewSlot = require('../models/InterviewSlot');
const InterviewFeedback = require('../models/InterviewFeedback');
const Notification = require('../models/Notification');
const {
  initialUsers,
  initialQuestions,
  initialStudyMaterials,
  initialQuizzes,
  initialQuizAttempts,
  initialInterviewSlots,
  initialInterviewFeedback,
  initialNotifications,
} = require('./mockDataStore');

const seedDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_placement_db';
  try {
    console.log(`Connecting to MongoDB at: ${uri}`);
    await mongoose.connect(uri);
    console.log(' Connected to MongoDB for seeding.');

    // Clear existing collections
    await User.deleteMany({});
    await Question.deleteMany({});
    await StudyMaterial.deleteMany({});
    await Quiz.deleteMany({});
    await QuizAttempt.deleteMany({});
    await InterviewSlot.deleteMany({});
    await InterviewFeedback.deleteMany({});
    await Notification.deleteMany({});
    console.log(' Cleared old collections.');

    // Seed Users (password hashing handled by Mongoose pre-save)
    const createdUsers = [];
    for (const u of initialUsers) {
      const user = await User.create({
        _id: u._id,
        name: u.name,
        email: u.email,
        password: u.password,
        role: u.role,
        status: u.status,
        rollNumber: u.rollNumber,
        department: u.department,
        semester: u.semester,
        cgpa: u.cgpa,
        phone: u.phone,
        bio: u.bio,
        avatar: u.avatar,
        targetCompanies: u.targetCompanies || [],
      });
      createdUsers.push(user);
    }
    console.log(` Seeded ${createdUsers.length} Users (Student, Faculty, Placement Officer)`);

    const student = createdUsers.find((u) => u.role === 'STUDENT');
    const faculty = createdUsers.find((u) => u.role === 'FACULTY');
    const po = createdUsers.find((u) => u.role === 'PLACEMENT_OFFICER');

    // Seed Study Materials
    const createdMaterials = [];
    for (const sm of initialStudyMaterials) {
      const mat = await StudyMaterial.create({
        _id: sm._id,
        title: sm.title,
        description: sm.description,
        category: sm.category,
        originalFileName: sm.originalFileName,
        fileType: sm.fileType,
        fileSize: sm.fileSize,
        fileUrl: sm.fileUrl,
        uploadedBy: faculty._id,
        ragProcessed: sm.ragProcessed,
        extractedTopics: sm.extractedTopics,
        chunkCount: sm.chunkCount,
        processingSummary: sm.processingSummary,
        suggestedQuestionsCount: sm.suggestedQuestionsCount,
        approvedQuestionsCount: sm.approvedQuestionsCount,
      });
      createdMaterials.push(mat);
    }
    console.log(` Seeded ${createdMaterials.length} Study Materials with RAG metadata`);

    // Seed Questions
    const createdQuestions = [];
    for (const q of initialQuestions) {
      const question = await Question.create({
        _id: q._id,
        text: q.text,
        category: q.category,
        difficulty: q.difficulty,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        isRagGenerated: q.isRagGenerated,
        status: q.status,
        createdBy: faculty._id,
        ragSourceDocument: q.isRagGenerated ? createdMaterials[0]._id : undefined,
      });
      createdQuestions.push(question);
    }
    console.log(` Seeded ${createdQuestions.length} Questions in Question Bank`);

    // Seed Quizzes (linking 20 questions)
    for (const qz of initialQuizzes) {
      await Quiz.create({
        _id: qz._id,
        title: qz.title,
        description: qz.description,
        category: qz.category,
        difficulty: qz.difficulty,
        questions: (qz.questions && qz.questions.length ? qz.questions : createdQuestions.slice(0, 20)).map((q) => q._id || q),
        totalQuestions: 20,
        durationMinutes: qz.durationMinutes,
        totalMarks: 20,
        passMarks: 12,
        isPublished: qz.isPublished,
        createdBy: faculty._id,
      });
    }
    console.log(` Seeded Quizzes with 20-question requirement`);

    // Seed Interview Slots
    const createdSlots = [];
    for (const slot of initialInterviewSlots) {
      const createdSlot = await InterviewSlot.create({
        _id: slot._id,
        placementOfficerId: po._id,
        title: slot.title,
        interviewType: slot.interviewType,
        date: slot.date,
        startTime: slot.startTime,
        endTime: slot.endTime,
        venue: slot.venue,
        meetingLink: slot.meetingLink,
        status: slot.status,
        isBooked: slot.isBooked,
        bookedBy: slot.isBooked ? student._id : undefined,
        bookedByName: slot.isBooked ? student.name : undefined,
        studentNotes: slot.studentNotes,
        feedbackSubmitted: slot.feedbackSubmitted,
      });
      createdSlots.push(createdSlot);
    }
    console.log(` Seeded Mock Interview Slots`);

    // Seed Feedback
    const bookedSlot = createdSlots.find((s) => s.isBooked) || createdSlots[0];
    await InterviewFeedback.create({
      _id: 'fb_init_01',
      interviewSlotId: bookedSlot ? bookedSlot._id : 'slot_01',
      studentId: student._id,
      placementOfficerId: po._id,
      technicalScore: 88,
      communicationScore: 84,
      confidenceScore: 90,
      problemSolvingScore: 86,
      overallScore: 87,
      strengths: 'Outstanding grasp of asynchronous Node.js architecture and event loops.',
      areasForImprovement: 'Diagram system design tradeoffs earlier in the response.',
      comments: 'Adwait demonstrated high technical competence and composure under pressure. Ready for Day-1 placements.',
      recommendation: 'Exceptional / Ready for Day-1 Placement',
    });
    console.log(` Seeded Placement Officer Feedback`);

    console.log(' Database Seeding Finished Successfully!');
    if (require.main === module) {
      process.exit(0);
    }
    return true;
  } catch (err) {
    console.error(' Seeding Error:', err.message);
    if (require.main === module) {
      process.exit(1);
    }
    return false;
  }
};

if (require.main === module) {
  seedDB();
}

module.exports = { seedDB };
