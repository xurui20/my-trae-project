const db = require('../database/db');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const id = Date.now().toString();
    const createdAt = new Date().toISOString();

    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO users (id, email, username, password, created_at)
         VALUES (?, ?, ?, ?, ?)`,
        [id, userData.email, userData.username, hashedPassword, createdAt],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({
              id,
              email: userData.email,
              username: userData.username,
              createdAt,
              learningStats: {
                totalPractice: 0,
                totalHours: 0,
                streak: 0,
                level: 1
              }
            });
          }
        }
      );
    });
  }

  static async findByEmail(email) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM users WHERE email = ?',
        [email],
        (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(row);
          }
        }
      );
    });
  }

  static async findById(id) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM users WHERE id = ?',
        [id],
        (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(row);
          }
        }
      );
    });
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  static async update(id, updates) {
    const setClause = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updates);
    values.push(id);

    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE users SET ${setClause} WHERE id = ?`,
        values,
        function(err) {
          if (err) {
            reject(err);
          } else {
            User.findById(id).then(resolve).catch(reject);
          }
        }
      );
    });
  }

  static async updateStats(userId, stats) {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE users 
         SET total_practice = total_practice + ?,
             total_hours = total_hours + ?,
             streak = ?,
             level = ?
         WHERE id = ?`,
        [stats.practiceCount || 0, stats.hours || 0, stats.streak || 0, stats.level || 1, userId],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve(true);
          }
        }
      );
    });
  }
}

module.exports = User;
