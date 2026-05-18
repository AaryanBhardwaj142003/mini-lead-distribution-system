const User = require('../models/User');
const Lead = require('../models/Lead');
const { getAssignmentStats } = require('../services/roundRobin');

exports.getAgents = async (req, res) => {
  try {
    const agents = await User.find({ role: 'Agent' }).select('-password');

    res.status(200).json({
      success: true,
      count: agents.length,
      agents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAgentStats = async (req, res) => {
  try {
    const stats = await getAssignmentStats();

    res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.removeAgent = async (req, res) => {
  try {
    const agentId = req.params.id;

    const agent = await User.findById(agentId);
    if (!agent || agent.role !== 'Agent') {
      return res.status(404).json({
        success: false,
        message: 'Agent not found',
      });
    }

    const agentLeads = await Lead.find({ assignedAgent: agentId });

    if (agentLeads.length > 0) {
      await Lead.updateMany({ assignedAgent: agentId }, { assignedAgent: null });
    }

    await User.findByIdAndDelete(agentId);

    res.status(200).json({
      success: true,
      message: 'Agent removed successfully',
      leadsUnassigned: agentLeads.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deactivateAgent = async (req, res) => {
  try {
    const agent = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    ).select('-password');

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Agent deactivated',
      agent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.activateAgent = async (req, res) => {
  try {
    const agent = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: true },
      { new: true }
    ).select('-password');

    if (!agent) {
      return res.status(404).json({
        success: false,
        message: 'Agent not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Agent activated',
      agent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
