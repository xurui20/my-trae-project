const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '.')));

const aiRoutes = require('./routes/ai');
const voiceRoutes = require('./routes/voice');
const coursesRoutes = require('./routes/courses');
const authRoutes = require('./routes/auth');
const practiceRoutes = require('./routes/practiceRecords');
const analyticsRoutes = require('./routes/analytics');
const quotesRoutes = require('./routes/quotes');
const progressRoutes = require('./routes/progress');

app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/voice', voiceRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/practice', practiceRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/quotes', quotesRoutes);
app.use('/api/progress', progressRoutes);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`✅ 服务器已启动: http://localhost:${PORT}`);
    console.log(`📋 API 端点:`);
    console.log(`   - POST /api/auth/register  (注册)`);
    console.log(`   - POST /api/auth/login     (登录)`);
    console.log(`   - GET  /api/auth/profile   (获取用户信息)`);
    console.log(`   - PUT  /api/auth/profile   (更新用户信息)`);
    console.log(`🤖 AI 功能端点:`);
    console.log(`   - POST /api/ai/chat        (AI 对话)`);
    console.log(`   - POST /api/ai/evaluate    (口语评分)`);
    console.log(`   - POST /api/ai/explain     (单词解释)`);
    console.log(`   - POST /api/ai/translate   (中英翻译)`);
    console.log(`   - POST /api/ai/grammar     (语法检查)`);
    console.log(`   - POST /api/ai/assist      (智能综合助手)`);
    console.log(`   - GET  /api/ai/features    (获取功能列表)`);
    console.log(`📊 数据分析端点:`);
    console.log(`   - GET /api/analytics/dashboard (仪表盘数据)`);
    console.log(`   - GET /api/analytics/weekly   (周数据)`);
    console.log(`   - GET /api/analytics/types    (类型统计)`);
    console.log(`   - GET /api/analytics/recent   (最近记录)`);
    console.log(`   - GET /api/analytics/insights (学习洞察)`);
    console.log(`   - GET /api/analytics/streak   (连续天数)`);
});
