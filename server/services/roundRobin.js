const User = require('../models/User');
const Lead = require('../models/Lead');

exports.assignLeadRoundRobin = async () => {
  try {
    const agents = await User.find({
      role: 'Agent',
      isActive: true,
    }).sort({ lastAssigned: 1 });

    if (agents.length === 0) {
      throw new Error('No active agents available for assignment');
    }

    const unassignedLead = await Lead.findOne({ assignedAgent: null });

    if (!unassignedLead) {
      return null;
    }

    const selectedAgent = agents[0];
    unassignedLead.assignedAgent = selectedAgent._id;
    await unassignedLead.save();

    selectedAgent.lastAssigned = new Date();
    await selectedAgent.save();

    return {
      lead: unassignedLead,
      assignedTo: selectedAgent,
    };
  } catch (error) {
    console.error('Round Robin Assignment Error:', error);
    throw error;
  }
};

exports.assignAllLeadsRoundRobin = async () => {
  try {
    const unassignedLeads = await Lead.find({ assignedAgent: null });

    if (unassignedLeads.length === 0) {
      return { message: 'No unassigned leads' };
    }

    const agents = await User.find({
      role: 'Agent',
      isActive: true,
    }).sort({ lastAssigned: 1 });

    if (agents.length === 0) {
      throw new Error('No active agents available');
    }

    let agentIndex = 0;
    const results = [];

    for (const lead of unassignedLeads) {
      const selectedAgent = agents[agentIndex % agents.length];
      lead.assignedAgent = selectedAgent._id;
      await lead.save();

      selectedAgent.lastAssigned = new Date();
      await selectedAgent.save();

      results.push({
        leadId: lead._id,
        assignedTo: selectedAgent._id,
      });

      agentIndex++;
    }

    return {
      success: true,
      assignedLeads: results.length,
      results,
    };
  } catch (error) {
    console.error('Bulk Assignment Error:', error);
    throw error;
  }
};

exports.getAssignmentStats = async () => {
  try {
    const agents = await User.find({ role: 'Agent' });
    const stats = [];

    for (const agent of agents) {
      const leadsCount = await Lead.countDocuments({ assignedAgent: agent._id });
      const convertedCount = await Lead.countDocuments({
        assignedAgent: agent._id,
        status: 'Converted',
      });

      stats.push({
        agent: {
          id: agent._id,
          name: agent.name,
          email: agent.email,
        },
        totalLeads: leadsCount,
        convertedLeads: convertedCount,
        lastAssigned: agent.lastAssigned,
      });
    }

    return stats;
  } catch (error) {
    console.error('Stats Error:', error);
    throw error;
  }
};
