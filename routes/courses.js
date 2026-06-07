const express = require('express');
const router = express.Router();
const store = require('../data/store');

router.get('/', (req, res) => {
  const { category, search } = req.query;
  
  let courses;
  if (search) {
    courses = store.searchCourses(search);
  } else if (category) {
    courses = store.getCoursesByCategory(category);
  } else {
    courses = store.getAllCourses();
  }
  
  res.json({
    success: true,
    data: courses
  });
});

router.get('/categories', (req, res) => {
  res.json({
    success: true,
    data: store.categories
  });
});

router.get('/:id', (req, res) => {
  const course = store.getCourseById(req.params.id);
  
  if (!course) {
    return res.status(404).json({
      success: false,
      message: '课程不存在'
    });
  }
  
  res.json({
    success: true,
    data: course
  });
});

module.exports = router;
