// 每日英语名言数据
const quotes = [
  {
    id: 1,
    english: "The only way to do great work is to love what you do.",
    chinese: "做出伟大工作的唯一方式是热爱你所做的事情。",
    author: "Steve Jobs",
    authorChinese: "史蒂夫·乔布斯",
    category: "励志"
  },
  {
    id: 2,
    english: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    chinese: "成功不是终点，失败也不是致命的：重要的是继续前进的勇气。",
    author: "Winston Churchill",
    authorChinese: "温斯顿·丘吉尔",
    category: "励志"
  },
  {
    id: 3,
    english: "Believe you can and you're halfway there.",
    chinese: "相信你能做到，你就已经成功了一半。",
    author: "Theodore Roosevelt",
    authorChinese: "西奥多·罗斯福",
    category: "自信"
  },
  {
    id: 4,
    english: "The future belongs to those who believe in the beauty of their dreams.",
    chinese: "未来属于那些相信自己梦想之美的人。",
    author: "Eleanor Roosevelt",
    authorChinese: "埃莉诺·罗斯福",
    category: "梦想"
  },
  {
    id: 5,
    english: "It does not matter how slowly you go as long as you do not stop.",
    chinese: "只要你不停止，走得慢一点也没关系。",
    author: "Confucius",
    authorChinese: "孔子",
    category: "坚持"
  },
  {
    id: 6,
    english: "Education is the most powerful weapon which you can use to change the world.",
    chinese: "教育是你用来改变世界的最强大的武器。",
    author: "Nelson Mandela",
    authorChinese: "纳尔逊·曼德拉",
    category: "教育"
  },
  {
    id: 7,
    english: "The best time to plant a tree was 20 years ago. The second best time is now.",
    chinese: "种树的最佳时间是20年前，其次是现在。",
    author: "Chinese Proverb",
    authorChinese: "中国谚语",
    category: "行动"
  },
  {
    id: 8,
    english: "Your time is limited, don't waste it living someone else's life.",
    chinese: "你的时间有限，不要浪费在过别人的生活上。",
    author: "Steve Jobs",
    authorChinese: "史蒂夫·乔布斯",
    category: "人生"
  },
  {
    id: 9,
    english: "The only limit to our realization of tomorrow is our doubts of today.",
    chinese: "我们对明天实现的唯一限制是我们今天的怀疑。",
    author: "Franklin D. Roosevelt",
    authorChinese: " Franklin D. 罗斯福",
    category: "未来"
  },
  {
    id: 10,
    english: "In the middle of difficulty lies opportunity.",
    chinese: "在困难中蕴藏着机会。",
    author: "Albert Einstein",
    authorChinese: "阿尔伯特·爱因斯坦",
    category: "机遇"
  },
  {
    id: 11,
    english: "Life is what happens when you're busy making other plans.",
    chinese: "生活就是当你忙着制定其他计划时发生的事情。",
    author: "John Lennon",
    authorChinese: "约翰·列侬",
    category: "人生"
  },
  {
    id: 12,
    english: "The way to get started is to quit talking and begin doing.",
    chinese: "开始的方法是停止谈论并开始行动。",
    author: "Walt Disney",
    authorChinese: "沃尔特·迪士尼",
    category: "行动"
  },
  {
    id: 13,
    english: "Don't watch the clock; do what it does. Keep going.",
    chinese: "不要看时钟；做它所做的事。继续前进。",
    author: "Sam Levenson",
    authorChinese: "Sam Levenson",
    category: "坚持"
  },
  {
    id: 14,
    english: "You miss 100% of the shots you don't take.",
    chinese: "你不尝试的投篮，100%都会错过。",
    author: "Wayne Gretzky",
    authorChinese: "Wayne Gretzky",
    category: "机遇"
  },
  {
    id: 15,
    english: "Whether you think you can or you think you can't, you're right.",
    chinese: "无论你认为自己能还是不能，你都是对的。",
    author: "Henry Ford",
    authorChinese: "亨利·福特",
    category: "自信"
  },
  {
    id: 16,
    english: "I have not failed. I've just found 10,000 ways that won't work.",
    chinese: "我没有失败。我只是找到了10,000种不起作用的方法。",
    author: "Thomas Edison",
    authorChinese: "托马斯·爱迪生",
    category: "坚持"
  },
  {
    id: 17,
    english: "The secret of getting ahead is getting started.",
    chinese: "领先的秘诀就是开始行动。",
    author: "Mark Twain",
    authorChinese: "马克·吐温",
    category: "行动"
  },
  {
    id: 18,
    english: "It is during our darkest moments that we must focus to see the light.",
    chinese: "正是在我们最黑暗的时刻，我们必须集中精力看到光明。",
    author: "Aristotle",
    authorChinese: "亚里士多德",
    category: "励志"
  },
  {
    id: 19,
    english: "Quality is not an act, it is a habit.",
    chinese: "质量不是一种行为，它是一种习惯。",
    author: "Aristotle",
    authorChinese: "亚里士多德",
    category: "习惯"
  },
  {
    id: 20,
    english: "Where there is a will, there is a way.",
    chinese: "有志者，事竟成。",
    author: "English Proverb",
    authorChinese: "英语谚语",
    category: "励志"
  },
  {
    id: 21,
    english: "Actions speak louder than words.",
    chinese: "行动胜于言语。",
    author: "English Proverb",
    authorChinese: "英语谚语",
    category: "行动"
  },
  {
    id: 22,
    english: "Knowledge is power.",
    chinese: "知识就是力量。",
    author: "Francis Bacon",
    authorChinese: "弗朗西斯·培根",
    category: "教育"
  },
  {
    id: 23,
    english: "Practice makes perfect.",
    chinese: "熟能生巧。",
    author: "English Proverb",
    authorChinese: "英语谚语",
    category: "学习"
  },
  {
    id: 24,
    english: "A journey of a thousand miles begins with a single step.",
    chinese: "千里之行，始于足下。",
    author: "Lao Tzu",
    authorChinese: "老子",
    category: "行动"
  },
  {
    id: 25,
    english: "Learn from yesterday, live for today, hope for tomorrow.",
    chinese: "从昨天学习，为今天而活，为明天希望。",
    author: "Albert Einstein",
    authorChinese: "阿尔伯特·爱因斯坦",
    category: "人生"
  },
  {
    id: 26,
    english: "The mind is everything. What you think you become.",
    chinese: "心态决定一切。你想什么，你就会成为什么。",
    author: "Buddha",
    authorChinese: "佛陀",
    category: "心态"
  },
  {
    id: 27,
    english: "Life shrinks or expands in proportion to one's courage.",
    chinese: "生活会根据一个人的勇气而缩小或扩大。",
    author: "Anaïs Nin",
    authorChinese: "Anaïs Nin",
    category: "勇气"
  },
  {
    id: 28,
    english: "Happiness is not something ready made. It comes from your own actions.",
    chinese: "幸福不是现成的东西。它来自你自己的行动。",
    author: "Dalai Lama",
    authorChinese: "达赖喇嘛",
    category: "幸福"
  },
  {
    id: 29,
    english: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
    chinese: "在一个不断试图让你成为其他人的世界里做自己，是最大的成就。",
    author: "Ralph Waldo Emerson",
    authorChinese: "拉尔夫·沃尔多·爱默生",
    category: "自我"
  },
  {
    id: 30,
    english: "Do what you can, with what you have, where you are.",
    chinese: "用你拥有的，在你所在的地方，做你能做的事。",
    author: "Theodore Roosevelt",
    authorChinese: "西奥多·罗斯福",
    category: "行动"
  }
];

// 根据日期获取每日名言
function getDailyQuote() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  const index = dayOfYear % quotes.length;
  return {
    ...quotes[index],
    date: today.toISOString().split('T')[0]
  };
}

// 获取所有名言
function getAllQuotes() {
  return quotes;
}

// 根据分类获取名言
function getQuotesByCategory(category) {
  return quotes.filter(q => q.category === category);
}

// 获取随机名言
function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

module.exports = {
  getDailyQuote,
  getAllQuotes,
  getQuotesByCategory,
  getRandomQuote
};