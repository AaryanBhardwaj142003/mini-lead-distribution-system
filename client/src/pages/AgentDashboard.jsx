import { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { LeadsTable } from '../components/LeadsTable';
import { leadAPI } from '../services/api';
import { FileText, CheckCircle } from 'lucide-react';

export const AgentDashboard = ({ user, onLogout }) => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const response = await leadAPI.getAgentLeads();
      setLeads(response.data.leads);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (leadId, newStatus) => {
    try {
      await leadAPI.updateLeadStatus(leadId, newStatus);
      setLeads(
        leads.map((lead) =>
          lead._id === leadId ? { ...lead, status: newStatus } : lead
        )
      );
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update lead status');
    }
  };

  const totalLeads = leads.length;
  const convertedLeads = leads.filter((l) => l.status === 'Converted').length;

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar user={user} onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900">My Leads</h2>
          <p className="text-slate-600">Manage your assigned leads</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Assigned</p>
                <p className="text-2xl font-bold text-slate-900">{totalLeads}</p>
              </div>
              <FileText size={32} className="text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Converted</p>
                <p className="text-2xl font-bold text-slate-900">{convertedLeads}</p>
              </div>
              <CheckCircle size={32} className="text-green-500" />
            </div>
          </div>
        </div>

        {/* Leads Table */}
        <div className="p-6">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900">Your Leads</h3>
            </div>

            <div className="p-6">
              <LeadsTable
                leads={leads}
                onStatusChange={handleStatusChange}
                loading={loading}
                isAgent={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
