const express = require('express');
const router = express.Router();

router.post('/to-text', (req, res) => {
  res.json({
    success: true,
    text: "语音识别结果：Hello, how are you?"
  });
});

router.post('/evaluate', (req, res) => {
  res.json({
    success: true,
    score: 88,
    advice: "发音很好！语调再自然一点会更地道。"
  });
});

module.exports = router;
