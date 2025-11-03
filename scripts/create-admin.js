const mongoose = require('mongoose');
const path = require('path');
const readline = require('readline');
const User = require(path.join(__dirname, '..', 'server', 'models', 'User'));
require('dotenv').config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/gate2pay');
    
    let adminUsername, adminEmail, adminPassword;

    // Если переданы все три параметра: username, email, password
    if (process.argv.length >= 5) {
      adminUsername = process.argv[2];
      adminEmail = process.argv[3];
      adminPassword = process.argv[4];
    } 
    // Если переданы два параметра: email, password
    else if (process.argv.length === 4) {
      adminEmail = process.argv[2];
      adminPassword = process.argv[3];
      adminUsername = adminEmail.split('@')[0]; // Используем часть email до @ как username
    } 
    // Если передан один параметр: email
    else if (process.argv.length === 3) {
      adminEmail = process.argv[2];
      adminPassword = await question('Enter password: ');
      adminUsername = await question('Enter username (press Enter to use email prefix): ') || adminEmail.split('@')[0];
    } 
    // Интерактивный ввод всех параметров
    else {
      adminUsername = await question('Enter username (default: admin): ') || 'admin';
      adminEmail = await question('Enter email (default: admin@gate2pay.com): ') || 'admin@gate2pay.com';
      adminPassword = await question('Enter password (default: admin123): ') || 'admin123';
    }

    const existingAdmin = await User.findOne({ email: adminEmail });
    
    if (existingAdmin) {
      console.log('Admin user already exists!');
      rl.close();
      await mongoose.disconnect();
      return;
    }

    const existingUsername = await User.findOne({ username: adminUsername });
    if (existingUsername) {
      console.log(`Username "${adminUsername}" already exists!`);
      rl.close();
      await mongoose.disconnect();
      return;
    }

    const admin = new User({
      username: adminUsername,
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
      balance: 0
    });

    await admin.save();
    console.log('\n✅ Admin user created successfully!');
    console.log(`Username: ${adminUsername}`);
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
    
    rl.close();
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error creating admin:', error);
    rl.close();
    process.exit(1);
  }
}

createAdmin();
