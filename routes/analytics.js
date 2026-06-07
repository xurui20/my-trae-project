const express = require('express');
const router = express.Router();
const AnalyticsService = require('../services/analyticsService');
const { verifyToken } = require('../middleware/auth');

router.get('/dashboard', verifyToken, async (req, res) => {
  try {
    const insights = await AnalyticsService.generateInsights(req.user.id);
    res.json({
      success: true,
      data: insights
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: '获取数据失败' });
  }
});

router.get('/weekly', verifyToken, async (req, res) => {
  try {
    const weeklyData = await AnalyticsService.getWeeklyProgress(req.user.id);
    res.json({
      success: true,
      data: weeklyData
    });
  } catch (error) {
    console.error('Weekly data error:', error);
    res.status(500).json({ error: '获取周数据失败' });
  }
});

router.get('/types', verifyToken, async (req, res) => {
  try {
    const typeStats = await AnalyticsService.getTypeDistribution(req.user.id);
    res.json({
      success: true,
      data: typeStats
    });
  } catch (error) {
    console.error('Type stats error:', error);
    res.status(500).json({ error: '获取类型统计失败' });
  }
});

router.get('/recent', verifyToken, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const records = await AnalyticsService.getRecentRecords(req.user.id, limit);
    res.json({
      success: true,
      data: records
    });
  } catch (error) {
    console.error('Recent records error:', error);
    res.status(500).json({ error: '获取最近记录失败' });
  }
});

router.get('/insights', verifyToken, async (req, res) => {
  try {
    const insights = await AnalyticsService.generateInsights(req.user.id);
    res.json({
      success: true,
      data: insights
    });
  } catch (error) {
    console.error('Insights error:', error);
    res.status(500).json({ error: '获取洞察失败' });
  }
});

router.get('/streak', verifyToken, async (req, res) => {
  try {
    const streak = await AnalyticsService.getStreak(req.user.id);
    res.json({
      success: true,
      streak
    });
  } catch (error) {
    console.error('Streak error:', error);
    res.status(500).json({ error: '获取连续天数失败' });
  }
});

module.exports = router;
