const fs = require('fs');
const path = require('path');

const recordsFile = path.join(__dirname, 'practiceRecords.json');

let records = [];

function loadRecords() {
  try {
    if (fs.existsSync(recordsFile)) {
      const data = fs.readFileSync(recordsFile, 'utf8');
      records = JSON.parse(data);
    }
  } catch (error) {
    console.error('加载练习记录失败:', error);
    records = [];
  }
}

function saveRecords() {
  try {
    fs.writeFileSync(recordsFile, JSON.stringify(records, null, 2));
  } catch (error) {
    console.error('保存练习记录失败:', error);
  }
}

loadRecords();

const practiceRecords = {
  create: (recordData) => {
    const newRecord = {
      id: Date.now().toString(),
      userId: recordData.userId,
      type: recordData.type,
      content: recordData.content,
      score: recordData.score,
      accuracy: recordData.accuracy,
      fluency: recordData.fluency,
      tips: recordData.tips || [],
      duration: recordData.duration || 0,
      createdAt: new Date().toISOString()
    };
    records.push(newRecord);
    saveRecords();
    return newRecord;
  },
  
  findByUserId: (userId) => {
    return records.filter(r => r.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  
  findById: (id) => {
    return records.find(r => r.id === id);
  },
  
  getStatistics: (userId) => {
    const userRecords = records.filter(r => r.userId === userId);
    const totalPractice = userRecords.length;
    const totalScore = userRecords.reduce((sum, r) => sum + (r.score || 0), 0);
    const avgScore = totalPractice > 0 ? Math.round(totalScore / totalPractice) : 0;
    const totalDuration = userRecords.reduce((sum, r) => sum + (r.duration || 0), 0);
    const todayRecords = userRecords.filter(r => {
      const today = new Date().toDateString();
      return new Date(r.createdAt).toDateString() === today;
    });
    
    return {
      totalPractice,
      avgScore,
      totalDuration,
      todayPractice: todayRecords.length,
      streak: calculateStreak(userRecords)
    };
  },
  
  getTypeStats: (userId) => {
    const userRecords = records.filter(r => r.userId === userId);
    const typeStats = {};
    
    userRecords.forEach(record => {
      const type = record.type || '其他';
      if (!typeStats[type]) {
        typeStats[type] = { count: 0, totalScore: 0 };
      }
      typeStats[type].count++;
      typeStats[type].totalScore += record.score || 0;
    });
    
    Object.keys(typeStats).forEach(type => {
      typeStats[type].avgScore = Math.round(typeStats[type].totalScore / typeStats[type].count);
    });
    
    return typeStats;
  },
  
  delete: (id) => {
    const index = records.findIndex(r => r.id === id);
    if (index !== -1) {
      records.splice(index, 1);
      saveRecords();
      return true;
    }
    return false;
  }
};

function calculateStreak(userRecords) {
  if (userRecords.length === 0) return 0;
  
  const sortedRecords = [...userRecords].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const today = new Date();
  const todayStr = today.toDateString();
  const yesterdayStr = new Date(today.getTime() - 24 * 60 * 60 * 1000).toDateString();
  
  const latestDate = new Date(sortedRecords[0].createdAt).toDateString();
  
  if (latestDate !== todayStr && latestDate !== yesterdayStr) {
    return 0;
  }
  
  let streak = 0;
  const dates = new Set();
  
  sortedRecords.forEach(record => {
    dates.add(new Date(record.createdAt).toDateString());
  });
  
  let checkDate = new Date(today);
  if (!dates.has(checkDate.toDateString())) {
    checkDate = new Date(today.getTime() - 24 * 60 * 60 * 1000);
  }
  
  while (dates.has(checkDate.toDateString())) {
    streak++;
    checkDate = new Date(checkDate.getTime() - 24 * 60 * 60 * 1000);
  }
  
  return streak;
}

module.exports = practiceRecords;
