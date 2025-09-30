const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/courseController');

router.get('/course', ctrl.getCourses);            // get all courses
router.get('/course/:id', ctrl.getCourseById);     // get course by id
router.post('/course', ctrl.createCourse);          // create course
router.put('/course/:id', ctrl.updateCourse);       // update course
router.delete('/course/:id', ctrl.deleteCourse);    // delete course

module.exports = router;
