export const StatusBadge = ({ status }) => {
  const styles = {
    New: 'bg-blue-100 text-blue-800 border border-blue-300',
    Contacted: 'bg-orange-100 text-orange-800 border border-orange-300',
    Converted: 'bg-green-100 text-green-800 border border-green-300',
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
};
