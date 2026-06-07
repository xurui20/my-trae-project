const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { generateToken, verifyToken } = require('../middleware/auth');

router.post('/register', async (req, res) => {
  try {
    const { email, password, username } = req.body;
    
    if (!email || !password || !username) {
      return res.status(400).json({ error: '请填写完整信息' });
    }
    
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: '该邮箱已被注册' });
    }
    
    const user = await User.create({ email, password, username });
    const token = generateToken(user.id);
    
    res.json({
      success: true,
      message: '注册成功',
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        learningStats: user.learningStats
      }
    });
  } catch (error) {
    console.error('注册错误:', error);
    res.status(500).json({ error: '注册失败，请重试' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: '请输入邮箱和密码' });
    }
    
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ error: '邮箱或密码错误' });
    }
    
    const isValidPassword = await User.verifyPassword(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: '邮箱或密码错误' });
    }
    
    const token = generateToken(user.id);
    
    res.json({
      success: true,
      message: '登录成功',
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        learningStats: {
          totalPractice: user.total_practice || 0,
          totalHours: user.total_hours || 0,
          streak: user.streak || 0,
          level: user.level || 1
        }
      }
    });
  } catch (error) {
    console.error('登录错误:', error);
    res.status(500).json({ error: '登录失败，请重试' });
  }
});

router.get('/profile', verifyToken, (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user.id,
      email: req.user.email,
      username: req.user.username,
      learningStats: {
        totalPractice: req.user.total_practice || 0,
        totalHours: req.user.total_hours || 0,
        streak: req.user.streak || 0,
        level: req.user.level || 1
      },
      createdAt: req.user.created_at
    }
  });
});

router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { username } = req.body;
    const updatedUser = await User.update(req.user.id, { username });
    
    res.json({
      success: true,
      message: '更新成功',
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        username: updatedUser.username,
        learningStats: {
          totalPractice: updatedUser.total_practice || 0,
          totalHours: updatedUser.total_hours || 0,
          streak: updatedUser.streak || 0,
          level: updatedUser.level || 1
        }
      }
    });
  } catch (error) {
    console.error('更新错误:', error);
    res.status(500).json({ error: '更新失败，请重试' });
  }
});

module.exports = router;
