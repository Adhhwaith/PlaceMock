const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => new mongoose.Types.ObjectId().toString(),
    },
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
    },
    role: {
      type: String,
      enum: ['STUDENT', 'FACULTY', 'PLACEMENT_OFFICER'],
      default: 'STUDENT',
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active',
    },
    // Academic & Profile Info
    rollNumber: {
      type: String,
      trim: true,
    },
    department: {
      type: String,
      default: 'Master of Computer Applications (MCA)',
    },
    semester: {
      type: String,
      default: 'Semester 3',
    },
    cgpa: {
      type: Number,
      default: 8.5,
    },
    phone: {
      type: String,
      trim: true,
    },
    bio: {
      type: String,
      default: 'MCA student focused on Full-Stack Development and Cloud Architecture.',
    },
    avatar: {
      type: String,
      default: '',
    },
    targetCompanies: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Encrypt password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
