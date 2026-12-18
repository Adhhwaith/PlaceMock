const mongoose = require('mongoose');

const isDBConnected = () => {
  return mongoose.connection.readyState === 1;
};

const getDBStatus = () => {
  const states = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting',
  };
  const readyState = mongoose.connection.readyState;
  const isConnected = readyState === 1;
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_placement_db';
  const isAtlas = uri.includes('mongodb+srv') || uri.includes('mongodb.net');

  return {
    connected: isConnected,
    state: states[readyState] || 'Unknown',
    readyState,
    type: isAtlas ? 'MongoDB Atlas (Cloud)' : 'MongoDB Local (Community)',
    host: isConnected ? mongoose.connection.host : null,
    port: isConnected ? mongoose.connection.port : null,
    name: isConnected ? mongoose.connection.name : 'smart_placement_db',
  };
};

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_placement_db';
  const isAtlas = uri.includes('mongodb+srv') || uri.includes('mongodb.net');
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`====================================================`);
    console.log(` MongoDB Connected Successfully!`);
    console.log(` Host:     ${conn.connection.host}`);
    console.log(` Database: ${conn.connection.name}`);
    console.log(` Mode:     ${isAtlas ? 'MongoDB Atlas (Cloud Cluster)' : 'Local MongoDB (localhost:27017)'}`);
    console.log(`====================================================`);

    // Auto-seed if database is empty
    try {
      const User = require('../models/User');
      const userCount = await User.countDocuments();
      if (userCount === 0) {
        console.log('ℹ️ Empty database detected. Running initial data seeder...');
        const { seedDB } = require('../seed/seedData');
        await seedDB();
      }
    } catch (seedErr) {
      console.warn('Auto-seed check note:', seedErr.message);
    }

    return conn;
  } catch (error) {
    console.warn(`====================================================`);
    console.warn(`⚠️ MongoDB connection warning: ${error.message}`);
    console.warn(`ℹ️ The application backend will run with Mock/Memory fallback mode until a live MongoDB connection is available in server/.env`);
    console.warn(`====================================================`);
    return null;
  }
};

module.exports = connectDB;
module.exports.isDBConnected = isDBConnected;
module.exports.getDBStatus = getDBStatus;

