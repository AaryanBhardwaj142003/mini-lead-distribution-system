const express = require('express');
const {
  createLead,
  getAllLeads,
  getLeadById,
  updateLeadStatus,
  updateLead,
  deleteLead,
  getAgentLeads,
  bulkAssignLeads,
} = require('../controllers/leadController');
const { protect, adminOnly, agentOnly } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, adminOnly, createLead);
router.get('/all', protect, adminOnly, getAllLeads);
router.get('/stats/assign', protect, adminOnly, bulkAssignLeads);
router.put('/:id', protect, adminOnly, updateLead);
router.delete('/:id', protect, adminOnly, deleteLead);

router.get('/agent/my-leads', protect, agentOnly, getAgentLeads);
router.patch('/:id/status', protect, agentOnly, updateLeadStatus);

router.get('/:id', protect, getLeadById);

module.exports = router;
