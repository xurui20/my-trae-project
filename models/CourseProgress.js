const db = require('../database/db');

class CourseProgress {
  static async getOrCreate(userId, courseId) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM course_progress WHERE user_id = ? AND course_id = ?',
        [userId, courseId],
        (err, row) => {
          if (err) {
            reject(err);
            return;
          }
          
          if (row) {
            resolve(row);
          } else {
            const id = Date.now().toString();
            const now = new Date().toISOString();
            
            db.run(
              'INSERT INTO course_progress (id, user_id, course_id, progress, completed, last_accessed) VALUES (?, ?, ?, 0, 0, ?)',
              [id, userId, courseId, now],
              function(err) {
                if (err) {
                  reject(err);
                } else {
                  resolve({
                    id,
                    user_id: userId,
                    course_id: courseId,
                    progress: 0,
                    completed: false,
                    last_accessed: now
                  });
                }
              }
            );
          }
        }
      );
    });
  }

  static async update(userId, courseId, progress, completed = false) {
    const now = new Date().toISOString();
    
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE course_progress SET progress = ?, completed = ?, last_accessed = ? WHERE user_id = ? AND course_id = ?',
        [progress, completed ? 1 : 0, now, userId, courseId],
        function(err) {
          if (err) {
            reject(err);
          } else if (this.changes === 0) {
            // 如果没有记录，创建新的
            const id = Date.now().toString();
            db.run(
              'INSERT INTO course_progress (id, user_id, course_id, progress, completed, last_accessed) VALUES (?, ?, ?, ?, ?, ?)',
              [id, userId, courseId, progress, completed ? 1 : 0, now],
              function(err) {
                if (err) {
                  reject(err);
                } else {
                  resolve({
                    id,
                    user_id: userId,
                    course_id: courseId,
                    progress,
                    completed,
                    last_accessed: now
                  });
                }
              }
            );
          } else {
            resolve({ user_id: userId, course_id: courseId, progress, completed, last_accessed: now });
          }
        }
      );
    });
  }

  static async getByUser(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM course_progress WHERE user_id = ? ORDER BY last_accessed DESC',
        [userId],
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

  static async getByCourse(userId, courseId) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM course_progress WHERE user_id = ? AND course_id = ?',
        [userId, courseId],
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

  static async getCompleted(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM course_progress WHERE user_id = ? AND completed = 1 ORDER BY last_accessed DESC',
        [userId],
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

  static async getInProgress(userId) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM course_progress WHERE user_id = ? AND completed = 0 ORDER BY last_accessed DESC',
        [userId],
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

  static async delete(userId, courseId) {
    return new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM course_progress WHERE user_id = ? AND course_id = ?',
        [userId, courseId],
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

module.exports = CourseProgress;
