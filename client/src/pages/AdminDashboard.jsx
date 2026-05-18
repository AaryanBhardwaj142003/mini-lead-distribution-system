import { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { LeadsTable } from '../components/LeadsTable';
import { SearchBar } from '../components/SearchBar';
import { leadAPI, adminAPI } from '../services/api';
import { Users, FileText, TrendingUp } from 'lucide-react';

export const AdminDashboard = ({ user, onLogout }) => {
  const [leads, setLeads] = useState([]);
  const [agents, setAgents] = useState([]);
  const [stats, setStats] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [leadsRes, agentsRes, statsRes] = await Promise.all([
        leadAPI.getAllLeads({ search: search || undefined }),
        adminAPI.getAgents(),
        adminAPI.getAgentStats(),
      ]);

      setLeads(leadsRes.data.leads);
      setAgents(agentsRes.data.agents);
      setStats(statsRes.data.stats);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;

    try {
      await leadAPI.deleteLead(id);
      setLeads(leads.filter((lead) => lead._id !== id));
    } catch (error) {
      console.error('Error deleting lead:', error);
      alert('Failed to delete lead');
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar user={user} onLogout={onLogout} />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 p-6">
          <h2 className="text-2xl font-bold text-slate-900">Admin Dashboard</h2>
          <p className="text-slate-600">Manage leads and agents</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Leads</p>
                <p className="text-2xl font-bold text-slate-900">{leads.length}</p>
              </div>
              <FileText size={32} className="text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Active Agents</p>
                <p className="text-2xl font-bold text-slate-900">
                  {agents.filter((a) => a.isActive).length}
                </p>
              </div>
              <Users size={32} className="text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Converted Leads</p>
                <p className="text-2xl font-bold text-slate-900">
                  {leads.filter((l) => l.status === 'Converted').length}
                </p>
              </div>
              <TrendingUp size={32} className="text-orange-500" />
            </div>
          </div>
        </div>

        {/* Leads Section */}
        <div className="p-6">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">All Leads</h3>
              <SearchBar
                value={search}
                onChange={(value) => {
                  setSearch(value);
                }}
                placeholder="Search by name or email..."
              />
            </div>

            <div className="p-6">
              <LeadsTable
                leads={leads}
                onDelete={handleDelete}
                loading={loading}
                isAgent={false}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
