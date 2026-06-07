const express = require('express');
const router = express.Router();
const { getDailyQuote, getAllQuotes, getQuotesByCategory, getRandomQuote } = require('../data/quotes');

// 获取每日名言
router.get('/daily', (req, res) => {
  const quote = getDailyQuote();
  res.json({
    success: true,
    quote
  });
});

// 获取所有名言
router.get('/all', (req, res) => {
  const quotes = getAllQuotes();
  res.json({
    success: true,
    quotes,
    total: quotes.length
  });
});

// 获取随机名言
router.get('/random', (req, res) => {
  const quote = getRandomQuote();
  res.json({
    success: true,
    quote
  });
});

// 根据分类获取名言
router.get('/category/:category', (req, res) => {
  const category = req.params.category;
  const quotes = getQuotesByCategory(category);
  res.json({
    success: true,
    quotes,
    category,
    total: quotes.length
  });
});

module.exports = router;