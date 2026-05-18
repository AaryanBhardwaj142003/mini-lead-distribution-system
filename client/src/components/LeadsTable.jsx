import { Edit2, Trash2, AlertCircle } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export const LeadsTable = ({
  leads,
  onStatusChange,
  onEdit,
  onDelete,
  isAgent = false,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-slate-50 rounded-lg">
        <AlertCircle size={48} className="text-slate-300 mb-2" />
        <p className="text-slate-600">No leads found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-300">
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Client Name
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Email
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Phone
            </th>
            {!isAgent && (
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
                Assigned Agent
              </th>
            )}
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Status
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr
              key={lead._id}
              className="border-b border-slate-200 hover:bg-slate-50 transition"
            >
              <td className="px-6 py-4 text-sm text-slate-800">{lead.clientName}</td>
              <td className="px-6 py-4 text-sm text-slate-600">{lead.email}</td>
              <td className="px-6 py-4 text-sm text-slate-600">{lead.phone}</td>
              {!isAgent && (
                <td className="px-6 py-4 text-sm text-slate-600">
                  {lead.assignedAgent?.name || 'Unassigned'}
                </td>
              )}
              <td className="px-6 py-4">
                <StatusBadge status={lead.status} />
              </td>
              <td className="px-6 py-4">
                <div className="flex gap-2">
                  {isAgent ? (
                    <select
                      value={lead.status}
                      onChange={(e) => onStatusChange(lead._id, e.target.value)}
                      className="px-2 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Converted">Converted</option>
                    </select>
                  ) : (
                    <>
                      <button
                        onClick={() => onEdit(lead)}
                        className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => onDelete(lead._id)}
                        className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
