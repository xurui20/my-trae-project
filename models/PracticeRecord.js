const db = require('../database/db');

class PracticeRecord {
  static async create(recordData) {
    const id = Date.now().toString();
    const createdAt = new Date().toISOString();
    const tips = recordData.tips ? JSON.stringify(recordData.tips) : null;

    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO practice_records 
         (id, user_id, type, content, score, accuracy, fluency, tips, duration, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, recordData.userId, recordData.type, recordData.content, recordData.score, 
         recordData.accuracy, recordData.fluency, tips, recordData.duration || 0, createdAt],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({
              id,
              userId: recordData.userId,
              type: recordData.type,
              content: recordData.content,
              score: recordData.score,
              accuracy: recordData.accuracy,
              fluency: recordData.fluency,
              tips: recordData.tips || [],
              duration: recordData.duration || 0,
              createdAt
            });
          }
        }
      );
    });
  }

  static async findByUserId(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM practice_records WHERE user_id = ? ORDER BY created_at DESC',
        [userId],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            const records = rows.map(row => ({
              ...row,
              tips: row.tips ? JSON.parse(row.tips) : []
            }));
            resolve(records);
          }
        }
      );
    });
  }

  static async findById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM practice_records WHERE id = ?',
        [id],
        (err, row) => {
          if (err) {
            reject(err);
          } else if (row) {
            resolve({
              ...row,
              tips: row.tips ? JSON.parse(row.tips) : []
            });
          } else {
            resolve(null);
          }
        }
      );
    });
  }

  static async getStatistics(userId) {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT 
           COUNT(*) as totalPractice,
           AVG(score) as avgScore,
           SUM(duration) as totalDuration
         FROM practice_records 
         WHERE user_id = ?`,
        [userId],
        async (err, stats) => {
          if (err) {
            reject(err);
          } else {
            const today = new Date().toDateString();
            const todayRecords = await PracticeRecord.getTodayRecords(userId);
            const streak = await PracticeRecord.calculateStreak(userId);

            resolve({
              totalPractice: stats.totalPractice || 0,
              avgScore: stats.avgScore ? Math.round(stats.avgScore) : 0,
              totalDuration: stats.totalDuration || 0,
              todayPractice: todayRecords.length,
              streak
            });
          }
        }
      );
    });
  }

  static async getTodayRecords(userId) {
    const today = new Date().toISOString().split('T')[0];
    return new Promise((resolve, reject) => {
      db.all(
        "SELECT * FROM practice_records WHERE user_id = ? AND DATE(created_at) = ?",
        [userId, today],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            resolve(rows);
          }
        }
      );
    });
  }

  static async calculateStreak(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT DISTINCT DATE(created_at) as date FROM practice_records WHERE user_id = ? ORDER BY date DESC',
        [userId],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            if (rows.length === 0) {
              resolve(0);
              return;
            }

            const dates = new Set(rows.map(r => r.date));
            const today = new Date().toISOString().split('T')[0];
            const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];

            const latestDate = rows[0].date;
            if (latestDate !== today && latestDate !== yesterday) {
              resolve(0);
              return;
            }

            let streak = 0;
            let checkDate = new Date();
            if (!dates.has(checkDate.toISOString().split('T')[0])) {
              checkDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
            }

            while (dates.has(checkDate.toISOString().split('T')[0])) {
              streak++;
              checkDate = new Date(checkDate.getTime() - 24 * 60 * 60 * 1000);
            }

            resolve(streak);
          }
        }
      );
    });
  }

  static async getTypeStats(userId) {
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
            const stats = {};
            rows.forEach(row => {
              stats[row.type] = {
                count: row.count,
                avgScore: Math.round(row.avgScore)
              };
            });
            resolve(stats);
          }
        }
      );
    });
  }

  static async delete(id) {
    return new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM practice_records WHERE id = ?',
        [id],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve(this.changes > 0);
          }
        }
      );
    });
  }
}

module.exports = PracticeRecord;
