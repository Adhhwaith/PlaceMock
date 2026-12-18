const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    text: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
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
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    options: [
      {
        id: {
          type: String, // 'A', 'B', 'C', 'D'
          required: true,
        },
        text: {
          type: String,
          required: true,
        },
      },
    ],
    correctAnswer: {
      type: String, // 'A', 'B', 'C', or 'D'
      required: [true, 'Correct answer identifier is required'],
    },
    explanation: {
      type: String,
      default: '',
    },
    isRagGenerated: {
      type: Boolean,
      default: false,
    },
    // Distinguishes questions directly extracted from uploaded PDF vs. RAG-LLM synthesized similar questions
    ragSourceType: {
      type: String,
      enum: ['direct_extracted', 'rag_llm_similar', 'manual'],
      default: 'rag_llm_similar',
    },
    ragSourceLabel: {
      type: String,
      default: '',
    },
    isDirectFromPdf: {
      type: Boolean,
      default: false,
    },
    similarToQuestionText: {
      type: String,
      default: '',
    },
    // RAG generated questions must start as pending_review until Faculty explicitly approves
    status: {
      type: String,
      enum: ['pending_review', 'approved', 'rejected'],
      default: 'approved', // Manual questions default to approved, RAG defaults to pending_review
    },
    ragSourceDocument: {
      type: String,
      ref: 'StudyMaterial',
    },
    createdBy: {
      type: String,
      ref: 'User',
      required: true,
    },
    tags: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Question', questionSchema);
