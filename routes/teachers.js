const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middlewares/auth');
const {
  getTeachers,
  getTeacher,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  uploadTeacherPhoto,
  getTeacherClasses,
  getTeacherTimetable
} = require('../controllers/teachers');

// Include other resource routers
const assignmentRouter = require('./assignments');
const timetableRouter = require('./timetable');

// Re-route into other resource routers
router.use('/:teacherId/assignments', assignmentRouter);
router.use('/:teacherId/timetable', timetableRouter);

// File upload
const { upload } = require('../utils/fileUpload');

router
  .route('/')
  .get(protect, getTeachers)
  .post(protect, authorize('admin'), createTeacher);

router
  .route('/:id/photo')
  .put(protect, authorize('admin'), upload.single('photo'), uploadTeacherPhoto);

router
  .route('/:id/classes')
  .get(protect, getTeacherClasses);

router
  .route('/:id/timetable')
  .get(protect, getTeacherTimetable);

router
  .route('/:id')
  .get(protect, getTeacher)
  .put(protect, authorize('admin'), updateTeacher)
  .delete(protect, authorize('admin'), deleteTeacher);

module.exports = router;
