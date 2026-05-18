import { Home, LogOut, Users, FileText } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Sidebar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const isAdmin = user?.role === 'Admin';

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold">Lead Distribution</h1>
        <p className="text-sm text-slate-400 mt-1">{user?.name}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {isAdmin ? (
            <>
              <Link
                to="/admin"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition"
              >
                <Home size={20} />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/admin/agents"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition"
              >
                <Users size={20} />
                <span>Manage Agents</span>
              </Link>
              <Link
                to="/admin/create-lead"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition"
              >
                <FileText size={20} />
                <span>Create Lead</span>
              </Link>
            </>
          ) : (
            <Link
              to="/agent"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-700 transition"
            >
              <Home size={20} />
              <span>My Leads</span>
            </Link>
          )}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};
