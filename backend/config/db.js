const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Remove deprecated options - Mongoose 7+ doesn't need them
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log(`✅ MongoDB Connected Successfully`);
    console.log(`📀 Database: ${conn.connection.name}`);
    console.log(`📍 Host: ${conn.connection.host}`);
    console.log(`🔢 Port: ${conn.connection.port}`);
    
    return conn;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    // Don't exit process, just log error
    console.log('💡 Make sure MongoDB is running:');
    console.log('   Windows: net start MongoDB');
    console.log('   Mac: brew services start mongodb-community');
    console.log('   Or download from: https://www.mongodb.com/try/download/community');
    process.exit(1);
  }
};

module.exports = connectDB;