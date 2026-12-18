const mongoose = require('mongoose');

const interviewSlotSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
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
    title: {
      type: String,
      required: [true, 'Slot title is required'],
      default: 'Comprehensive Technical & HR Mock Interview',
    },
    interviewType: {
      type: String,
      required: [true, 'Interview type is required'],
      enum: [
        'Technical Mock',
        'HR Mock',
        'Aptitude & Technical Combined',
        'System Design Mock',
        'Comprehensive Placement Mock',
      ],
      default: 'Technical Mock',
    },
    date: {
      type: String, // e.g., '2026-10-05'
      required: [true, 'Date is required'],
    },
    startTime: {
      type: String, // e.g., '10:00 AM'
      required: [true, 'Start time is required'],
    },
    endTime: {
      type: String, // e.g., '10:45 AM'
      required: [true, 'End time is required'],
    },
    venue: {
      type: String,
      default: 'Placement Cell Interview Lab 2 / Google Meet',
    },
    meetingLink: {
      type: String,
      default: 'https://meet.google.com/mock-placement-interview',
    },
    status: {
      type: String,
      enum: ['available', 'booked', 'completed', 'cancelled'],
      default: 'available',
    },
    isBooked: {
      type: Boolean,
      default: false,
    },
    bookedBy: {
      type: String,
      ref: 'User',
    },
    bookedByName: {
      type: String,
    },
    bookedAt: {
      type: Date,
    },
    studentNotes: {
      type: String,
      default: '',
    },
    feedbackSubmitted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('InterviewSlot', interviewSlotSchema);
