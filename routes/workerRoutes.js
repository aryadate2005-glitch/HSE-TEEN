const express = require('express');
const router = express.Router();

const {
  createIncident,
  getMyReports,
  getIncidentById,
  updateDraft,
  submitIncident,
  uploadPhotos,
  deletePhoto,
  getWorkerDashboard,
} = require('../controllers/workerController');

const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { uploadMultiple } = require('../middleware/upload');

// All routes protected — worker role only
router.use(auth);
router.use(authorize('worker'));

// Dashboard
router.get('/dashboard', getWorkerDashboard);

// Incidents — createIncident accepts JSON (no multer here)
router.post('/incidents', createIncident);
router.get('/incidents', getMyReports);
router.get('/incidents/:id', getIncidentById);
router.put('/incidents/:id/draft', updateDraft);
router.put('/incidents/:id/submit', submitIncident);

// Photos — only photo routes use multer
router.post('/incidents/:id/photos', uploadMultiple, uploadPhotos);
router.delete('/incidents/:id/photos/:photoId', deletePhoto);

module.exports = router;