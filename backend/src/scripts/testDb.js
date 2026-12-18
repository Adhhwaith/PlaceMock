require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Question = require('../models/Question');
const StudyMaterial = require('../models/StudyMaterial');
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const InterviewSlot = require('../models/InterviewSlot');
const InterviewFeedback = require('../models/InterviewFeedback');
const Notification = require('../models/Notification');

async function testConnection() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_placement_db';
  const isAtlas = uri.includes('mongodb+srv') || uri.includes('mongodb.net');

  console.log('====================================================');
  console.log(' 🔍 MONGODB DATABASE CONNECTIVITY DIAGNOSTIC');
  console.log('====================================================');
  console.log(` Target URI:     ${uri.replace(/:([^@]+)@/, ':****@')}`);
  console.log(` Expected Mode:  ${isAtlas ? 'MongoDB Atlas (Cloud)' : 'Local MongoDB (localhost:27017)'}`);
  console.log(' Connecting to database...\n');

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 6000,
    });

    console.log(' Connection Status:   CONNECTED');
    console.log(` Connected Host:      ${conn.connection.host}`);
    console.log(` Connected Port:      ${conn.connection.port || 'Default'}`);
    console.log(` Database Name:       ${conn.connection.name}`);
    console.log('----------------------------------------------------');

    // Document counts
    const [
      userCount,
      questionCount,
      materialCount,
      quizCount,
      attemptCount,
      slotCount,
      feedbackCount,
      notifCount,
    ] = await Promise.all([
      User.countDocuments(),
      Question.countDocuments(),
      StudyMaterial.countDocuments(),
      Quiz.countDocuments(),
      QuizAttempt.countDocuments(),
      InterviewSlot.countDocuments(),
      InterviewFeedback.countDocuments(),
      Notification.countDocuments(),
    ]);

    console.log(' 📊 Current Database Collection Counts:');
    console.log(`    - Users:               ${userCount}`);
    console.log(`    - Question Bank:       ${questionCount}`);
    console.log(`    - Study Materials:     ${materialCount}`);
    console.log(`    - Quizzes (20 Qs):     ${quizCount}`);
    console.log(`    - Quiz Attempts:       ${attemptCount}`);
    console.log(`    - Interview Slots:     ${slotCount}`);
    console.log(`    - Interview Feedback:  ${feedbackCount}`);
    console.log(`    - Notifications:       ${notifCount}`);
    console.log('----------------------------------------------------');

    // Display sample users if any
    if (userCount > 0) {
      const sampleUsers = await User.find({}, 'name email role status').limit(4).lean();
      console.log(' 👥 Available Seed Accounts for Testing:');
      sampleUsers.forEach((u) => {
        console.log(`    • [${u.role}] ${u.name} (${u.email}) [Status: ${u.status}]`);
      });
      console.log('    • Default password for all seed accounts: password123');
    } else {
      console.log(' ⚠️ Collections are empty. You can run "npm run seed" to populate initial data.');
    }

    console.log('====================================================');
    console.log(' Result: Database is FULLY OPERATIONAL and CONNECTED!');
    console.log('====================================================\n');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error(' Connection Status: FAILED');
    console.error(` Error Details:     ${error.message}`);
    console.log('----------------------------------------------------');
    console.log(' Troubleshooting Steps:');
    if (isAtlas) {
      console.log(' 1. Check your Atlas username and password in server/.env');
      console.log(' 2. In MongoDB Atlas, verify Network Access allows "0.0.0.0/0" (Allow from Anywhere)');
      console.log(' 3. Ensure the database user has "readWriteAnyDatabase" or "dbOwner" privileges.');
    } else {
      console.log(' 1. Ensure the local MongoDB service is running (e.g. Services -> MongoDB)');
      console.log(' 2. Verify localhost:27017 is reachable.');
    }
    console.log('====================================================\n');
    process.exit(1);
  }
}

testConnection();
