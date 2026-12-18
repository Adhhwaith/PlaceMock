const mongoose = require('mongoose');

const quizAttemptSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    studentId: {
      type: String,
      ref: 'User',
      required: true,
    },
    quizId: {
      type: String,
      ref: 'Quiz',
      required: true,
    },
    answers: [
      {
        questionId: {
          type: String,
          ref: 'Question',
        },
        selectedOption: {
          type: String, // 'A', 'B', 'C', 'D' or null
        },
        correctOption: {
          type: String,
        },
        isCorrect: {
          type: Boolean,
          default: false,
        },
      },
    ],
    score: {
      type: Number,
      required: true,
      default: 0,
    },
    totalQuestions: {
      type: Number,
      required: true,
      default: 20,
    },
    correctCount: {
      type: Number,
      required: true,
      default: 0,
    },
    wrongCount: {
      type: Number,
      required: true,
      default: 0,
    },
    unansweredCount: {
      type: Number,
      default: 0,
    },
    percentage: {
      type: Number,
      required: true,
      default: 0,
    },
    passed: {
      type: Boolean,
      default: false,
    },
    timeTakenSeconds: {
      type: Number,
      default: 0,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('QuizAttempt', quizAttemptSchema);
