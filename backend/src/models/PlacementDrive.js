const mongoose = require('mongoose');

const placementDriveSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    companyLogo: {
      type: String,
      default: '',
    },
    designation: {
      type: String,
      required: [true, 'Designation / job role is required'],
      trim: true,
    },
    packageCtc: {
      type: String,
      default: '₹8 - 14 LPA',
    },
    driveDate: {
      type: String,
      required: [true, 'Drive date is required'],
    },
    registrationDeadline: {
      type: String,
      default: '',
    },
    eligibility: {
      type: String,
      default: 'CGPA >= 7.0, MCA / B.Tech CSE / IT, No active backlogs',
    },
    location: {
      type: String,
      default: 'Bengaluru / Hyderabad (On-site / Hybrid)',
    },
    jobType: {
      type: String,
      enum: ['Full Time', 'Intern + Full Time', 'Contract to Hire', 'Internship'],
      default: 'Full Time',
    },
    description: {
      type: String,
      default: 'Campus hiring drive for core engineering and development roles.',
    },
    selectionRounds: {
      type: [String],
      default: ['Online Assessment', 'Technical Interview', 'HR Round'],
    },
    status: {
      type: String,
      enum: ['UPCOMING', 'REGISTRATIONS_OPEN', 'IN_PROGRESS', 'COMPLETED'],
      default: 'REGISTRATIONS_OPEN',
    },
    registeredStudents: {
      type: [String],
      default: [],
    },
    createdBy: {
      type: String,
      default: 'Placement Cell HQ',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('PlacementDrive', placementDriveSchema);
