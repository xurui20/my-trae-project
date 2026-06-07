const courses = [
  {
    id: 1,
    title: '零基础英语入门',
    description: '适合英语基础薄弱的学习者，从发音和基础语法开始',
    price: 99,
    category: '基础入门',
    icon: 'book',
    lessons: 24,
    duration: '12小时'
  },
  {
    id: 2,
    title: '日常英语会话',
    description: '掌握日常生活中的常用对话，提高口语交流能力',
    price: 129,
    category: '日常交流',
    icon: 'comments',
    lessons: 30,
    duration: '15小时'
  },
  {
    id: 3,
    title: '商务英语实战',
    description: '学习商务场景中的专业英语，提升职场竞争力',
    price: 199,
    category: '商务英语',
    icon: 'briefcase',
    lessons: 36,
    duration: '18小时'
  },
  {
    id: 4,
    title: '出国旅行英语',
    description: '掌握出国旅行所需的英语表达，轻松应对各种场景',
    price: 89,
    category: '日常交流',
    icon: 'plane',
    lessons: 20,
    duration: '10小时'
  },
  {
    id: 5,
    title: '考试英语备考',
    description: '针对各类英语考试的备考指导，提高考试成绩',
    price: 159,
    category: '进阶提升',
    icon: 'graduation-cap',
    lessons: 40,
    duration: '20小时'
  },
  {
    id: 6,
    title: '发音技巧提升',
    description: '纠正发音问题，掌握英语语音语调的技巧',
    price: 119,
    category: '进阶提升',
    icon: 'microphone',
    lessons: 28,
    duration: '14小时'
  }
];

const categories = ['全部课程', '基础入门', '进阶提升', '商务英语', '日常交流'];

module.exports = {
  courses,
  categories,
  
  getAllCourses: () => courses,
  
  getCourseById: (id) => courses.find(c => c.id === parseInt(id)),
  
  getCoursesByCategory: (category) => {
    if (category === '全部课程' || !category) {
      return courses;
    }
    return courses.filter(c => c.category === category);
  },
  
  searchCourses: (keyword) => {
    const lowerKeyword = keyword.toLowerCase();
    return courses.filter(c => 
      c.title.toLowerCase().includes(lowerKeyword) || 
      c.description.toLowerCase().includes(lowerKeyword)
    );
  }
};
