const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middlewares/auth');
const {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
  uploadStudentPhoto,
  getStudentsInClass
} = require('../controllers/students');

// Include other resource routers
const attendanceRouter = require('./attendance');
const resultRouter = require('./results');

// Re-route into other resource routers
router.use('/:studentId/attendance', attendanceRouter);
router.use('/:studentId/results', resultRouter);

// File upload
const { upload } = require('../utils/fileUpload');

router
  .route('/')
  .get(protect, getStudents)
  .post(protect, authorize('admin'), createStudent);

router
  .route('/class/:classId')
  .get(protect, getStudentsInClass);

router
  .route('/:id/photo')
  .put(protect, authorize('admin'), upload.single('photo'), uploadStudentPhoto);

router
  .route('/:id')
  .get(protect, getStudent)
  .put(protect, authorize('admin'), updateStudent)
  .delete(protect, authorize('admin'), deleteStudent);

module.exports = router;
