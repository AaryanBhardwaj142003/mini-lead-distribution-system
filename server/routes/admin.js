const express = require('express');
const {
  getAgents,
  getAgentStats,
  removeAgent,
  deactivateAgent,
  activateAgent,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.use(protect, adminOnly);

router.get('/agents', getAgents);
router.get('/agents/stats', getAgentStats);
router.delete('/agents/:id', removeAgent);
router.patch('/agents/:id/deactivate', deactivateAgent);
router.patch('/agents/:id/activate', activateAgent);

module.exports = router;
