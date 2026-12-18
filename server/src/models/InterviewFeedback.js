const mongoose = require('mongoose');

const interviewFeedbackSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    interviewSlotId: {
      type: String,
      ref: 'InterviewSlot',
      required: true,
    },
    studentId: {
      type: String,
      ref: 'User',
      required: true,
    },
    facultyId: {
      type: String,
      ref: 'User',
      required: false,
    },
    interviewerName: {
      type: String,
      default: 'Dr. Ramesh Kulkarni (Faculty Interviewer)',
    },
    placementOfficerId: {
      type: String,
      ref: 'User',
      required: false,
    },
    // The exact 4 specific core metrics + overall score requested by USER:
    // 1. Technical knowledge
    // 2. Communication
    // 3. Confidence
    // 4. Problem solving
    // 5. Overall score
    // 6. Comments
    technicalScore: {
      type: Number,
      required: [true, 'Technical knowledge score is required (0-100)'],
      min: 0,
      max: 100,
    },
    communicationScore: {
      type: Number,
      required: [true, 'Communication score is required (0-100)'],
      min: 0,
      max: 100,
    },
    confidenceScore: {
      type: Number,
      required: [true, 'Confidence score is required (0-100)'],
      min: 0,
      max: 100,
    },
    problemSolvingScore: {
      type: Number,
      required: [true, 'Problem solving score is required (0-100)'],
      min: 0,
      max: 100,
    },
    overallScore: {
      type: Number,
      required: [true, 'Overall score is required (0-100)'],
      min: 0,
      max: 100,
    },
    strengths: {
      type: String,
      default: '',
    },
    areasForImprovement: {
      type: String,
      default: '',
    },
    comments: {
      type: String,
      required: [true, 'Detailed feedback comments are required'],
    },
    recommendation: {
      type: String,
      enum: ['Exceptional / Ready for Day-1 Placement', 'Good / Minor Refinements Needed', 'Needs More Preparation', 'Retake Mock Recommended'],
      default: 'Good / Minor Refinements Needed',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('InterviewFeedback', interviewFeedbackSchema);
