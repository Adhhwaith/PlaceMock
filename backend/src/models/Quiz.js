const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    title: {
      type: String,
      required: [true, 'Quiz title is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Aptitude',
        'Technical',
        'Programming',
        'Logical Reasoning',
        'Communication / HR',
      ],
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard', 'Mixed'],
      default: 'Medium',
    },
    questions: [
      {
        type: String,
        ref: 'Question',
      },
    ],
    // The requirement states each quiz should contain 20 questions
    totalQuestions: {
      type: Number,
      default: 20,
    },
    durationMinutes: {
      type: Number,
      required: [true, 'Duration in minutes is required'],
      default: 30,
    },
    totalMarks: {
      type: Number,
      default: 20, // 1 mark per question
    },
    passMarks: {
      type: Number,
      default: 12, // 60%
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: String,
      ref: 'User',
      required: true,
    },
    attemptsCount: {
      type: Number,
      default: 0,
    },
    averageScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Quiz', quizSchema);
