const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

async function removeOldIndex() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gate2pay');
    
    const db = mongoose.connection.db;
    const collection = db.collection('users');
    
    try {
      const indexes = await collection.indexes();
      console.log('Current indexes:', indexes.map(i => i.name));
      
      const apiKeyIndex = indexes.find(i => i.name === 'apiKey_1');
      if (apiKeyIndex) {
        await collection.dropIndex('apiKey_1');
        console.log('✅ Successfully removed apiKey_1 index');
      } else {
        console.log('ℹ️  apiKey_1 index does not exist');
      }
    } catch (error) {
      if (error.code === 27) {
        console.log('ℹ️  apiKey_1 index does not exist');
      } else {
        throw error;
      }
    }
    
    await mongoose.disconnect();
    console.log('Done!');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

removeOldIndex();

