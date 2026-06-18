import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Papa from 'papaparse';
import { Download, ArrowLeft } from 'lucide-react';

export default function DataAnalysis() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [formRes, subsRes] = await Promise.all([
        fetch(`/api/forms/${id}`),
        fetch(`/api/forms/${id}/submissions`)
      ]);
      const formData = await formRes.json();
      const subsData = await subsRes.json();
      setForm(formData);
      setSubmissions(subsData);
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    if (!form || submissions.length === 0) return;
    
    // Extract headers based on form fields
    const headers = form.fields.map(f => f.label);
    headers.unshift('Submitted At');

    const data = submissions.map(sub => {
      const row = [new Date(sub.createdAt).toLocaleString()];
      form.fields.forEach(field => {
        let answer = sub.answers[field.id];
        if (Array.isArray(answer)) answer = answer.join(', ');
        if (typeof answer === 'boolean') answer = answer ? 'Yes' : 'No';
        row.push(answer || '');
      });
      return row;
    });

    data.unshift(headers);
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${form.title}-submissions.csv`;
    a.click();
  };

  if (loading) return <div className="text-center py-10">Loading responses...</div>;
  if (!form) return <div className="text-center py-10">Form not found</div>;

  return (
    <div>
      <div className="flex items-center mb-6">
        <Link to="/admin" className="mr-4 text-gray-500 hover:text-gray-900 transition">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900 flex-1">{form.title} - Responses</h1>
        <button 
          onClick={downloadCSV}
          disabled={submissions.length === 0}
          className="flex items-center bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="w-4 h-4 mr-2" /> Download CSV
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        {submissions.length === 0 ? (
          <div className="p-10 text-center text-gray-500">No responses yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 whitespace-nowrap">Date</th>
                  {form.fields.map(field => (
                    <th key={field.id} className="px-6 py-3 whitespace-nowrap">{field.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {submissions.map(sub => (
                  <tr key={sub._id} className="bg-white border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">{new Date(sub.createdAt).toLocaleString()}</td>
                    {form.fields.map(field => {
                      let answer = sub.answers[field.id];
                      if (Array.isArray(answer)) answer = answer.join(', ');
                      if (typeof answer === 'boolean') answer = answer ? 'Yes' : 'No';
                      return (
                        <td key={field.id} className="px-6 py-4 max-w-xs truncate" title={answer}>
                          {answer || '-'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
