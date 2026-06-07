const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const usersFile = path.join(__dirname, 'users.json');

let users = [];

function loadUsers() {
  try {
    if (fs.existsSync(usersFile)) {
      const data = fs.readFileSync(usersFile, 'utf8');
      users = JSON.parse(data);
    }
  } catch (error) {
    console.error('加载用户数据失败:', error);
    users = [];
  }
}

function saveUsers() {
  try {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('保存用户数据失败:', error);
  }
}

loadUsers();

const usersDB = {
  findByEmail: (email) => users.find(u => u.email === email),
  findById: (id) => users.find(u => u.id === id),
  create: async (userData) => {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser = {
      id: Date.now().toString(),
      email: userData.email,
      username: userData.username,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      learningStats: {
        totalPractice: 0,
        totalHours: 0,
        streak: 0,
        level: 1
      }
    };
    users.push(newUser);
    saveUsers();
    return newUser;
  },
  verifyPassword: async (plainPassword, hashedPassword) => {
    return bcrypt.compare(plainPassword, hashedPassword);
  },
  update: (id, updates) => {
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      saveUsers();
      return users[index];
    }
    return null;
  }
};

module.exports = usersDB;
