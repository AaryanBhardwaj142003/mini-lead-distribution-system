const Lead = require('../models/Lead');
const { assignLeadRoundRobin, assignAllLeadsRoundRobin } = require('../services/roundRobin');

exports.createLead = async (req, res) => {
  try {
    const { clientName, email, phone, notes } = req.body;

    if (!clientName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const lead = await Lead.create({
      clientName,
      email,
      phone,
      notes,
    });

    const assignment = await assignLeadRoundRobin();

    res.status(201).json({
      success: true,
      lead: assignment?.lead || lead,
      message: assignment ? 'Lead created and assigned' : 'Lead created but no agents available',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllLeads = async (req, res) => {
  try {
    const { status, agent, search } = req.query;
    let filter = {};

    if (status) filter.status = status;
    if (agent) filter.assignedAgent = agent;
    if (search) {
      filter.$or = [
        { clientName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const leads = await Lead.find(filter)
      .populate('assignedAgent', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedAgent', 'name email');

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['New', 'Contacted', 'Converted'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
      });
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('assignedAgent', 'name email');

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateLead = async (req, res) => {
  try {
    const { clientName, email, phone, status, notes } = req.body;

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { clientName, email, phone, status, notes },
      { new: true, runValidators: true }
    ).populate('assignedAgent', 'name email');

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Lead deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAgentLeads = async (req, res) => {
  try {
    const agentId = req.user.id;
    const { status } = req.query;

    let filter = { assignedAgent: agentId };
    if (status) filter.status = status;

    const leads = await Lead.find(filter)
      .populate('assignedAgent', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.bulkAssignLeads = async (req, res) => {
  try {
    const result = await assignAllLeadsRoundRobin();

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
