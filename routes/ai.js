const express = require('express');
const router = express.Router();
const AIService = require('../services/aiService');

// 英语对话 - 主要聊天功能
router.post('/chat', (req, res) => {
  const message = req.body.message || '';
  
  const reply = AIService.generateChatResponse(message);
  
  res.json({
    success: true,
    reply,
    type: 'chat',
  });
});

// 口语评分评估
router.post('/evaluate', (req, res) => {
  const { text, duration } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: '请提供要评估的文本' });
  }
  
  const evaluation = AIService.evaluateSpeaking(text, duration);
  
  res.json({
    success: true,
    evaluation,
    type: 'evaluation',
  });
});

// 单词解释
router.post('/explain', (req, res) => {
  const { word } = req.body;
  
  if (!word) {
    return res.status(400).json({ error: '请提供要查询的单词' });
  }
  
  const explanation = AIService.explainWord(word);
  
  res.json({
    success: true,
    explanation,
    type: 'explanation',
  });
});

// 翻译功能
router.post('/translate', (req, res) => {
  const { text } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: '请提供要翻译的文本' });
  }
  
  const translation = AIService.translate(text);
  
  res.json({
    success: true,
    translation,
    type: 'translation',
  });
});

// 语法检查
router.post('/grammar', (req, res) => {
  const { text } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: '请提供要检查的文本' });
  }
  
  const grammarCheck = AIService.checkGrammar(text);
  
  res.json({
    success: true,
    grammarCheck,
    type: 'grammar',
  });
});

// 综合AI功能 - 根据输入自动判断功能
router.post('/assist', (req, res) => {
  const { text, mode } = req.body;
  
  if (!text) {
    return res.status(400).json({ error: '请提供文本' });
  }
  
  let result;
  
  switch (mode) {
    case 'chat':
      result = { type: 'chat', reply: AIService.generateChatResponse(text) };
      break;
    case 'evaluate':
      result = { type: 'evaluation', evaluation: AIService.evaluateSpeaking(text) };
      break;
    case 'explain':
      result = { type: 'explanation', explanation: AIService.explainWord(text) };
      break;
    case 'translate':
      result = { type: 'translation', translation: AIService.translate(text) };
      break;
    case 'grammar':
      result = { type: 'grammar', grammarCheck: AIService.checkGrammar(text) };
      break;
    default:
      // 智能判断
      if (text.length <= 2 && /^[a-zA-Z]+$/.test(text)) {
        result = { type: 'explanation', explanation: AIService.explainWord(text) };
      } else if (/[\u4e00-\u9fa5]/.test(text) || text.toLowerCase().includes('translate')) {
        result = { type: 'translation', translation: AIService.translate(text) };
      } else if (text.toLowerCase().includes('grammar') || text.split('.').length > 1) {
        result = { type: 'grammar', grammarCheck: AIService.checkGrammar(text) };
      } else {
        result = { type: 'chat', reply: AIService.generateChatResponse(text) };
      }
  }
  
  res.json({
    success: true,
    ...result,
  });
});

// 获取可用的AI功能列表
router.get('/features', (req, res) => {
  res.json({
    success: true,
    features: [
      { id: 'chat', name: 'AI 对话', description: '与AI进行英语对话练习' },
      { id: 'evaluate', name: '口语评分', description: '评估你的口语表达' },
      { id: 'explain', name: '单词解释', description: '查询单词的定义和用法' },
      { id: 'translate', name: '中英翻译', description: '中英文互译功能' },
      { id: 'grammar', name: '语法检查', description: '检查和纠正语法错误' },
    ],
  });
});

module.exports = router;
