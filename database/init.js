const db = require('./db');

const createUsersTable = `
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    created_at TEXT NOT NULL,
    total_practice INTEGER DEFAULT 0,
    total_hours REAL DEFAULT 0,
    streak INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1
  );
`;

const createPracticeRecordsTable = `
  CREATE TABLE IF NOT EXISTS practice_records (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    type TEXT NOT NULL,
    content TEXT NOT NULL,
    score INTEGER NOT NULL,
    accuracy INTEGER,
    fluency INTEGER,
    tips TEXT,
    duration INTEGER DEFAULT 0,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`;

const createCourseProgressTable = `
  CREATE TABLE IF NOT EXISTS course_progress (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    course_id TEXT NOT NULL,
    progress INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT 0,
    last_accessed TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE(user_id, course_id)
  );
`;

db.serialize(() => {
  db.run(createUsersTable, (err) => {
    if (err) {
      console.error('创建 users 表失败:', err.message);
    } else {
      console.log('✅ users 表创建成功');
    }
  });

  db.run(createPracticeRecordsTable, (err) => {
    if (err) {
      console.error('创建 practice_records 表失败:', err.message);
    } else {
      console.log('✅ practice_records 表创建成功');
    }
  });

  db.run(createCourseProgressTable, (err) => {
    if (err) {
      console.error('创建 course_progress 表失败:', err.message);
    } else {
      console.log('✅ course_progress 表创建成功');
    }
  });

  db.close((err) => {
    if (err) {
      console.error('关闭数据库失败:', err.message);
    } else {
      console.log('✅ 数据库初始化完成');
    }
  });
});
