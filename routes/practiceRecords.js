const express = require('express');
const router = express.Router();
const PracticeRecord = require('../models/PracticeRecord');
const { verifyToken } = require('../middleware/auth');

router.post('/record', verifyToken, async (req, res) => {
  try {
    const { type, content, score, accuracy, fluency, tips, duration } = req.body;
    
    if (!type || !content || score === undefined) {
      return res.status(400).json({ error: '请提供完整的练习数据' });
    }
    
    const record = await PracticeRecord.create({
      userId: req.user.id,
      type,
      content,
      score,
      accuracy,
      fluency,
      tips,
      duration
    });
    
    res.json({
      success: true,
      message: '练习记录保存成功',
      record
    });
  } catch (error) {
    console.error('保存练习记录错误:', error);
    res.status(500).json({ error: '保存失败，请重试' });
  }
});

router.get('/records', verifyToken, async (req, res) => {
  try {
    const records = await PracticeRecord.findByUserId(req.user.id);
    res.json({
      success: true,
      records
    });
  } catch (error) {
    console.error('获取练习记录错误:', error);
    res.status(500).json({ error: '获取失败，请重试' });
  }
});

router.get('/records/:id', verifyToken, async (req, res) => {
  try {
    const record = await PracticeRecord.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ error: '记录不存在' });
    }
    
    if (record.user_id !== req.user.id) {
      return res.status(403).json({ error: '无权访问此记录' });
    }
    
    res.json({
      success: true,
      record
    });
  } catch (error) {
    console.error('获取练习记录错误:', error);
    res.status(500).json({ error: '获取失败，请重试' });
  }
});

router.delete('/records/:id', verifyToken, async (req, res) => {
  try {
    const record = await PracticeRecord.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ error: '记录不存在' });
    }
    
    if (record.user_id !== req.user.id) {
      return res.status(403).json({ error: '无权删除此记录' });
    }
    
    await PracticeRecord.delete(req.params.id);
    
    res.json({
      success: true,
      message: '删除成功'
    });
  } catch (error) {
    console.error('删除练习记录错误:', error);
    res.status(500).json({ error: '删除失败，请重试' });
  }
});

router.get('/statistics', verifyToken, async (req, res) => {
  try {
    const stats = await PracticeRecord.getStatistics(req.user.id);
    const typeStats = await PracticeRecord.getTypeStats(req.user.id);
    
    res.json({
      success: true,
      statistics: stats,
      typeStatistics: typeStats
    });
  } catch (error) {
    console.error('获取统计数据错误:', error);
    res.status(500).json({ error: '获取失败，请重试' });
  }
});

module.exports = router;
