const mongoose = require('mongoose');

const studyMaterialSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    title: {
      type: String,
      required: [true, 'Material title is required'],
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
    originalFileName: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ['pdf', 'docx', 'doc', 'txt', 'markdown'],
      default: 'pdf',
    },
    fileSize: {
      type: String, // e.g. "2.4 MB"
      default: '1.2 MB',
    },
    fileUrl: {
      type: String,
      default: '',
    },
    uploadedBy: {
      type: String,
      ref: 'User',
      required: true,
    },
    // RAG Pipeline Metadata
    ragProcessed: {
      type: Boolean,
      default: false,
    },
    processedAt: {
      type: Date,
    },
    extractedTopics: [
      {
        type: String,
      },
    ],
    chunkCount: {
      type: Number,
      default: 0,
    },
    processingSummary: {
      type: String,
      default: '',
    },
    suggestedQuestionsCount: {
      type: Number,
      default: 0,
    },
    directQuestionsCount: {
      type: Number,
      default: 0,
    },
    similarQuestionsCount: {
      type: Number,
      default: 0,
    },
    approvedQuestionsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('StudyMaterial', studyMaterialSchema);
