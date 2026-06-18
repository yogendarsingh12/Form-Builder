import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Eye, Copy, BarChart2, Pencil } from 'lucide-react';

export default function AdminDashboard() {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const res = await fetch('/api/forms');
      const data = await res.json();
      setForms(data);
    } catch (error) {
      console.error('Failed to fetch forms', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteForm = async (id) => {
    if (!window.confirm('Are you sure you want to delete this form?')) return;
    try {
      await fetch(`/api/forms/${id}`, { method: 'DELETE' });
      setForms(forms.filter(f => f._id !== id));
    } catch (error) {
      console.error('Failed to delete form', error);
    }
  };

  const copyLink = (id) => {
    const url = `${window.location.origin}/form/${id}`;
    navigator.clipboard.writeText(url);
    alert('Link copied to clipboard!');
  };

  if (loading) return <div className="text-center py-10">Loading forms...</div>;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Your Forms</h1>
      {forms.length === 0 ? (
        <div className="text-center bg-white p-10 rounded-lg shadow-sm border border-gray-100">
          <p className="text-gray-500 mb-4">You haven't created any forms yet.</p>
          <Link to="/admin/create" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition">
            Create your first form
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {forms.map(form => (
            <div key={form._id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition flex flex-col">
              <h2 className="text-lg font-medium text-gray-900 mb-2 truncate">{form.title}</h2>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2 h-10 flex-grow">{form.description || 'No description'}</p>
              
              <div className="flex justify-between items-center text-gray-400 mt-4 pt-4 border-t border-gray-100">
                <div className="flex space-x-1">
                  <button onClick={() => copyLink(form._id)} className="p-2 hover:text-blue-600 hover:bg-blue-50 rounded-md transition" title="Copy Link">
                    <Copy className="w-4 h-4" />
                  </button>
                  <Link to={`/admin/edit/${form._id}`} className="p-2 hover:text-blue-600 hover:bg-blue-50 rounded-md transition" title="Edit Form">
                    <Pencil className="w-4 h-4" />
                  </Link>
                  <Link to={`/form/${form._id}`} className="p-2 hover:text-green-600 hover:bg-green-50 rounded-md transition" title="View Form" target="_blank">
                    <Eye className="w-4 h-4" />
                  </Link>
                  <Link to={`/admin/${form._id}`} className="p-2 hover:text-purple-600 hover:bg-purple-50 rounded-md transition" title="View Responses">
                    <BarChart2 className="w-4 h-4" />
                  </Link>
                </div>
                <button onClick={() => deleteForm(form._id)} className="p-2 hover:text-red-600 hover:bg-red-50 rounded-md transition" title="Delete Form">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
