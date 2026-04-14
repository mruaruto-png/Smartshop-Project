
// ALERT ROUTES 

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/Auth');

const {
  getAlerts,
  getAlert,
  createAlert,
  updateAlert,
  toggleAlert,
  deleteAlert,
  deleteAllAlerts
} = require('../controllers/alertController');

// All alert routes are protected
router.use(protect);

// GET /api/alerts - Get all alerts
// POST /api/alerts - Create new alert
// DELETE /api/alerts - Delete all alerts
router.route('/')
  .get(getAlerts)
  .post(createAlert)
  .delete(deleteAllAlerts);

// GET /api/alerts/:id - Get single alert
// PUT /api/alerts/:id - Update alert
// DELETE /api/alerts/:id - Delete alert
router.route('/:id')
  .get(getAlert)
  .put(updateAlert)
  .delete(deleteAlert);

// PUT /api/alerts/:id/toggle - Toggle alert
router.put('/:id/toggle', toggleAlert);

// ✅ DON'T FORGET THIS LINE!
module.exports = router;