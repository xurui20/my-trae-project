const db = require('../database/db');

class AnalyticsService {
  static async getLearningStats(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT 
          COUNT(*) as totalPractice,
          AVG(score) as avgScore,
          SUM(duration) as totalDuration,
          COUNT(CASE WHEN DATE(created_at) = DATE('now') THEN 1 END) as todayPractice
         FROM practice_records WHERE user_id = ?`,
        [userId],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            const stats = rows[0];
            resolve({
              totalPractice: stats.totalPractice || 0,
              avgScore: stats.avgScore ? Math.round(stats.avgScore) : 0,
              totalDuration: stats.totalDuration || 0,
              todayPractice: stats.todayPractice || 0
            });
          }
        }
      );
    });
  }

  static async getWeeklyProgress(userId) {
    return new Promise((resolve, reject) => {
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date.toISOString().split('T')[0]);
      }

      const placeholders = days.map(() => '?').join(',');
      db.all(
        `SELECT 
          DATE(created_at) as date,
          COUNT(*) as count,
          AVG(score) as avgScore,
          SUM(duration) as totalDuration
         FROM practice_records 
         WHERE user_id = ? AND DATE(created_at) IN (${placeholders})
         GROUP BY DATE(created_at)
         ORDER BY DATE(created_at)`,
        [userId, ...days],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            const result = days.map(date => {
              const dayData = rows.find(r => r.date === date);
              return {
                date,
                dayName: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][new Date(date).getDay()],
                count: dayData ? dayData.count : 0,
                avgScore: dayData ? Math.round(dayData.avgScore) : 0,
                totalDuration: dayData ? dayData.totalDuration : 0
              };
            });
            resolve(result);
          }
        }
      );
    });
  }

  static async getTypeDistribution(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT 
          type,
          COUNT(*) as count,
          AVG(score) as avgScore
         FROM practice_records 
         WHERE user_id = ?
         GROUP BY type`,
        [userId],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            const typeMap = {
              'chat': 'AI对话',
              'evaluation': '口语评分',
              'practice': '练习',
              'translation': '翻译',
              'grammar': '语法检查'
            };
            
            resolve(rows.map(row => ({
              type: typeMap[row.type] || row.type,
              count: row.count,
              avgScore: Math.round(row.avgScore)
            })));
          }
        }
      );
    });
  }

  static async getRecentRecords(userId, limit = 10) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM practice_records WHERE user_id = ? ORDER BY created_at DESC LIMIT ?',
        [userId, limit],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            const typeMap = {
              'chat': 'AI对话',
              'evaluation': '口语评分',
              'practice': '练习',
              'translation': '翻译',
              'grammar': '语法检查'
            };
            
            resolve(rows.map(row => ({
              id: row.id,
              type: typeMap[row.type] || row.type,
              content: row.content,
              score: row.score,
              accuracy: row.accuracy,
              fluency: row.fluency,
              duration: row.duration,
              createdAt: row.created_at
            })));
          }
        }
      );
    });
  }

  static async getStreak(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT DISTINCT DATE(created_at) as date 
         FROM practice_records 
         WHERE user_id = ? 
         ORDER BY date DESC`,
        [userId],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            if (rows.length === 0) {
              resolve(0);
              return;
            }

            const dates = rows.map(r => r.date);
            const today = new Date().toISOString().split('T')[0];
            const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
            
            if (dates[0] !== today && dates[0] !== yesterday) {
              resolve(0);
              return;
            }

            let streak = 1;
            let checkDate = new Date(dates[0]);
            
            for (let i = 1; i < dates.length; i++) {
              checkDate.setDate(checkDate.getDate() - 1);
              const expectedDate = checkDate.toISOString().split('T')[0];
              
              if (dates[i] === expectedDate) {
                streak++;
              } else {
                break;
              }
            }

            resolve(streak);
          }
        }
      );
    });
  }

  static async getWeakAreas(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT 
          type,
          AVG(score) as avgScore,
          COUNT(*) as totalCount
         FROM practice_records 
         WHERE user_id = ?
         GROUP BY type
         HAVING avgScore < 70
         ORDER BY avgScore ASC`,
        [userId],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            const typeMap = {
              'chat': 'AI对话',
              'evaluation': '口语评分',
              'practice': '练习',
              'translation': '翻译',
              'grammar': '语法检查'
            };
            
            resolve(rows.map(row => ({
              type: typeMap[row.type] || row.type,
              avgScore: Math.round(row.avgScore),
              totalCount: row.totalCount,
              suggestion: this.getSuggestion(row.type)
            })));
          }
        }
      );
    });
  }

  static getSuggestion(type) {
    const suggestions = {
      'chat': '建议多进行日常对话练习，注意语调和流利度',
      'evaluation': '需要加强口语表达，多进行跟读练习',
      'practice': '继续保持练习，尝试更复杂的句子结构',
      'translation': '建议多积累词汇，注意中英文化差异',
      'grammar': '需要加强语法基础，多做语法练习题'
    };
    return suggestions[type] || '继续加油，坚持练习！';
  }

  static async generateInsights(userId) {
    const stats = await this.getLearningStats(userId);
    const streak = await this.getStreak(userId);
    const typeStats = await this.getTypeDistribution(userId);
    const weakAreas = await this.getWeakAreas(userId);

    const insights = [];

    if (stats.totalPractice > 0) {
      insights.push(`你已完成 ${stats.totalPractice} 次练习，太棒了！`);
    }

    if (streak > 1) {
      insights.push(`已连续学习 ${streak} 天，坚持就是胜利！`);
    }

    if (stats.avgScore >= 80) {
      insights.push('你的平均分数很优秀，继续保持！');
    } else if (stats.avgScore >= 60) {
      insights.push('进步很大，再接再厉！');
    }

    if (typeStats.length > 0) {
      const topType = typeStats.reduce((a, b) => a.count > b.count ? a : b);
      insights.push(`你最喜欢的练习类型是"${topType.type}"`);
    }

    if (weakAreas.length > 0) {
      insights.push(`"${weakAreas[0].type}"需要更多关注`);
    }

    return {
      stats,
      streak,
      typeStats,
      weakAreas,
      insights
    };
  }
}

module.exports = AnalyticsService;
