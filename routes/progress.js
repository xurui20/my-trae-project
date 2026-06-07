const express = require('express');
const router = express.Router();
const CourseProgress = require('../models/CourseProgress');
const PracticeRecord = require('../models/PracticeRecord');
const AnalyticsService = require('../services/analyticsService');
const { verifyToken } = require('../middleware/auth');

// 获取用户学习进度概览
router.get('/overview', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    
    // 获取学习统计
    const stats = await AnalyticsService.getLearningStats(userId);
    const streak = await AnalyticsService.getStreak(userId);
    const weeklyData = await AnalyticsService.getWeeklyProgress(userId);
    
    // 获取课程进度
    const allProgress = await CourseProgress.getByUser(userId);
    const completedCourses = await CourseProgress.getCompleted(userId);
    const inProgressCourses = await CourseProgress.getInProgress(userId);
    
    // 获取最近练习记录
    const recentRecords = await PracticeRecord.getRecentRecords(userId, 5);
    
    // 课程数据映射
    const courseData = {
      'beginner': { title: '零基础英语入门', icon: 'fa-graduation-cap', color: 'blue' },
      'daily': { title: '日常英语会话', icon: 'fa-comments', color: 'green' },
      'business': { title: '商务英语实战', icon: 'fa-briefcase', color: 'purple' },
      'travel': { title: '出国旅行英语', icon: 'fa-plane', color: 'orange' },
      'pronunciation': { title: '英语发音技巧提升', icon: 'fa-microphone', color: 'red' }
    };
    
    res.json({
      success: true,
      data: {
        stats: {
          totalPractice: stats.totalPractice || 0,
          avgScore: stats.avgScore || 0,
          totalHours: stats.totalHours || 0,
          todayPractice: stats.todayPractice || 0,
          streak
        },
        courses: {
          total: allProgress.length,
          completed: completedCourses.length,
          inProgress: inProgressCourses.length,
          list: allProgress.map(p => ({
            ...p,
            courseInfo: courseData[p.course_id] || { 
              title: p.course_id, 
              icon: 'fa-book', 
              color: 'gray' 
            }
          }))
        },
        weeklyData,
        recentRecords
      }
    });
  } catch (error) {
    console.error('获取学习进度概览失败:', error);
    res.status(500).json({ error: '获取学习进度失败' });
  }
});

// 获取课程进度
router.get('/course/:courseId', verifyToken, async (req, res) => {
  try {
    const progress = await CourseProgress.getOrCreate(req.user.id, req.params.courseId);
    res.json({ success: true, data: progress });
  } catch (error) {
    console.error('获取课程进度失败:', error);
    res.status(500).json({ error: '获取课程进度失败' });
  }
});

// 更新课程进度
router.put('/course/:courseId', verifyToken, async (req, res) => {
  try {
    const { progress, completed } = req.body;
    
    const updatedProgress = await CourseProgress.update(
      req.user.id,
      req.params.courseId,
      progress,
      completed
    );
    
    res.json({
      success: true,
      message: '进度更新成功',
      data: updatedProgress
    });
  } catch (error) {
    console.error('更新课程进度失败:', error);
    res.status(500).json({ error: '更新进度失败' });
  }
});

// 获取学习日历数据
router.get('/calendar', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const allRecords = await PracticeRecord.findByUserId(userId);
    
    // 按日期分组
    const calendarData = {};
    allRecords.forEach(record => {
      const date = record.created_at.split('T')[0];
      if (!calendarData[date]) {
        calendarData[date] = {
          count: 0,
          totalScore: 0,
          practiceTypes: new Set()
        };
      }
      calendarData[date].count++;
      calendarData[date].totalScore += record.score || 0;
      calendarData[date].practiceTypes.add(record.type);
    });
    
    // 转换为数组并计算平均分数
    const calendarArray = Object.entries(calendarData).map(([date, data]) => ({
      date,
      count: data.count,
      avgScore: Math.round(data.totalScore / data.count),
      types: Array.from(data.practiceTypes)
    }));
    
    res.json({
      success: true,
      data: calendarArray
    });
  } catch (error) {
    console.error('获取学习日历失败:', error);
    res.status(500).json({ error: '获取学习日历失败' });
  }
});

// 获取成就信息
router.get('/achievements', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const stats = await AnalyticsService.getLearningStats(userId);
    const streak = await AnalyticsService.getStreak(userId);
    const allProgress = await CourseProgress.getByUser(userId);
    const allRecords = await PracticeRecord.findByUserId(userId);
    
    const achievements = [];
    
    // 成就条件
    if (stats.totalPractice >= 1) achievements.push({
      id: 'first_practice',
      title: '初次练习',
      description: '完成第一次英语练习',
      icon: 'fa-star',
      color: 'yellow',
      unlocked: true,
      unlockedAt: allRecords.length > 0 ? allRecords[allRecords.length - 1].created_at : null
    });
    
    if (streak >= 7) achievements.push({
      id: 'week_streak',
      title: '坚持一周',
      description: '连续学习7天',
      icon: 'fa-fire',
      color: 'orange',
      unlocked: true,
      unlockedAt: new Date().toISOString()
    });
    
    if (streak >= 30) achievements.push({
      id: 'month_streak',
      title: '坚持一月',
      description: '连续学习30天',
      icon: 'fa-trophy',
      color: 'purple',
      unlocked: true,
      unlockedAt: new Date().toISOString()
    });
    
    if (allProgress.filter(p => p.completed).length >= 3) achievements.push({
      id: 'course_master',
      title: '课程达人',
      description: '完成3门课程',
      icon: 'fa-graduation-cap',
      color: 'green',
      unlocked: true,
      unlockedAt: new Date().toISOString()
    });
    
    if (stats.totalPractice >= 50) achievements.push({
      id: 'practice_fan',
      title: '练习狂人',
      description: '累计完成50次练习',
      icon: 'fa-rocket',
      color: 'red',
      unlocked: true,
      unlockedAt: new Date().toISOString()
    });
    
    // 未解锁的成就
    const allAchievements = [
      { id: 'first_practice', title: '初次练习', description: '完成第一次英语练习', icon: 'fa-star', color: 'yellow' },
      { id: 'week_streak', title: '坚持一周', description: '连续学习7天', icon: 'fa-fire', color: 'orange' },
      { id: 'month_streak', title: '坚持一月', description: '连续学习30天', icon: 'fa-trophy', color: 'purple' },
      { id: 'course_master', title: '课程达人', description: '完成3门课程', icon: 'fa-graduation-cap', color: 'green' },
      { id: 'practice_fan', title: '练习狂人', description: '累计完成50次练习', icon: 'fa-rocket', color: 'red' },
      { id: 'hundred_practice', title: '百炼成钢', description: '累计完成100次练习', icon: 'fa-diamond', color: 'blue' },
      { id: 'perfectionist', title: '完美主义', description: '达到平均分数90+', icon: 'fa-check-circle', color: 'teal' }
    ];
    
    // 合并已解锁和未解锁的
    const result = allAchievements.map(a => {
      const unlocked = achievements.find(u => u.id === a.id);
      if (unlocked) {
        return { ...a, unlocked: true, unlockedAt: unlocked.unlockedAt };
      }
      return { ...a, unlocked: false, unlockedAt: null };
    });
    
    res.json({
      success: true,
      data: {
        achievements: result,
        totalUnlocked: achievements.length,
        total: allAchievements.length
      }
    });
  } catch (error) {
    console.error('获取成就信息失败:', error);
    res.status(500).json({ error: '获取成就信息失败' });
  }
});

module.exports = router;
