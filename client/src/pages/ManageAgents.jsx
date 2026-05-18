import { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { adminAPI } from '../services/api';
import { Trash2, ToggleLeft, ToggleRight } from 'lucide-react';

export const ManageAgents = ({ user, onLogout }) => {
  const [agents, setAgents] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      setLoading(true);
      const [agentsRes, statsRes] = await Promise.all([
        adminAPI.getAgents(),
        adminAPI.getAgentStats(),
      ]);

      setAgents(agentsRes.data.agents);
      setStats(statsRes.data.stats);
    } catch (error) {
      console.error('Error fetching agents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure? All their leads will be unassigned.')) return;

    try {
      await adminAPI.removeAgent(id);
      setAgents(agents.filter((a) => a._id !== id));
      await fetchAgents();
    } catch (error) {
      console.error('Error deleting agent:', error);
      alert('Failed to delete agent');
    }
  };

  const handleToggleActive = async (id, isActive) => {
    try {
      if (isActive) {
        await adminAPI.deactivateAgent(id);
      } else {
        await adminAPI.activateAgent(id);
      }
      await fetchAgents();
    } catch (error) {
      console.error('Error updating agent:', error);
      alert('Failed to update agent');
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar user={user} onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900">Manage Agents</h2>
          <p className="text-slate-600">View and manage your sales agents</p>
        </div>

        {/* Agents Table */}
        <div className="p-6">
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                    Total Leads
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                    Converted
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {agents.map((agent) => {
                  const agentStats = stats.find((s) => s.agent.id === agent._id);
                  return (
                    <tr key={agent._id} className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="px-6 py-4 text-sm text-slate-800">{agent.name}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{agent.email}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {agentStats?.totalLeads || 0}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {agentStats?.convertedLeads || 0}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            agent.isActive
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {agent.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleToggleActive(agent._id, agent.isActive)
                            }
                            className="p-2 bg-yellow-100 text-yellow-600 rounded hover:bg-yellow-200 transition"
                          >
                            {agent.isActive ? (
                              <ToggleRight size={16} />
                            ) : (
                              <ToggleLeft size={16} />
                            )}
                          </button>
                          <button
                            onClick={() => handleDelete(agent._id)}
                            className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
