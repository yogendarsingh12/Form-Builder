import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Plus, Trash2, Settings, Type, List, CheckSquare, CircleDot, ArrowLeft } from 'lucide-react';

export default function EditForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fields, setFields] = useState([]);
  const [styling, setStyling] = useState({
    primaryColor: '#3b82f6',
    fontFamily: 'Inter',
    alignment: 'left'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchForm();
  }, [id]);

  const fetchForm = async () => {
    try {
      const res = await fetch(`/api/forms/${id}`);
      if (res.ok) {
        const data = await res.json();
        setTitle(data.title);
        setDescription(data.description || '');
        setFields(data.fields || []);
        if (data.styling) setStyling(data.styling);
      } else {
        alert('Form not found');
        navigate('/admin');
      }
    } catch (error) {
      console.error('Failed to fetch form', error);
      alert('Error loading form');
    } finally {
      setLoading(false);
    }
  };

  const addField = (type) => {
    const newField = {
      id: Math.random().toString(36).substring(7),
      type,
      label: `New ${type} field`,
      options: type === 'dropdown' || type === 'radio' ? ['Option 1', 'Option 2'] : [],
      required: false,
      width: 'full'
    };
    setFields([...fields, newField]);
  };

  const removeField = (fieldId) => {
    setFields(fields.filter(f => f.id !== fieldId));
  };

  const updateField = (fieldId, updates) => {
    setFields(fields.map(f => f.id === fieldId ? { ...f, ...updates } : f));
  };

  const addOption = (fieldId) => {
    setFields(fields.map(f => {
      if (f.id === fieldId) {
        return { ...f, options: [...f.options, `Option ${f.options.length + 1}`] };
      }
      return f;
    }));
  };

  const updateOption = (fieldId, index, value) => {
    setFields(fields.map(f => {
      if (f.id === fieldId) {
        const newOptions = [...f.options];
        newOptions[index] = value;
        return { ...f, options: newOptions };
      }
      return f;
    }));
  };

  const removeOption = (fieldId, index) => {
    setFields(fields.map(f => {
      if (f.id === fieldId) {
        const newOptions = f.options.filter((_, i) => i !== index);
        return { ...f, options: newOptions };
      }
      return f;
    }));
  };

  const handleSave = async () => {
    if (fields.length === 0) {
      alert('Please add at least one field to your form.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/forms/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, fields, styling })
      });
      if (res.ok) {
        navigate('/admin');
      } else {
        alert('Failed to update form');
      }
    } catch (error) {
      console.error(error);
      alert('Error updating form');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="text-center py-10">Loading form builder...</div>;

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-64 space-y-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <Link to="/admin" className="flex items-center text-gray-500 hover:text-gray-900 transition mb-6 text-sm font-medium">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
          </Link>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center"><Plus className="w-4 h-4 mr-2" /> Add Fields</h3>
          <div className="space-y-2">
            <button onClick={() => addField('text')} className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-50 border border-gray-100 flex items-center text-sm"><Type className="w-4 h-4 mr-2 text-gray-500" /> Text Input</button>
            <button onClick={() => addField('textarea')} className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-50 border border-gray-100 flex items-center text-sm"><List className="w-4 h-4 mr-2 text-gray-500" /> Textarea</button>
            <button onClick={() => addField('dropdown')} className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-50 border border-gray-100 flex items-center text-sm"><List className="w-4 h-4 mr-2 text-gray-500" /> Dropdown</button>
            <button onClick={() => addField('radio')} className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-50 border border-gray-100 flex items-center text-sm"><CircleDot className="w-4 h-4 mr-2 text-gray-500" /> Radio Buttons</button>
            <button onClick={() => addField('checkbox')} className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-50 border border-gray-100 flex items-center text-sm"><CheckSquare className="w-4 h-4 mr-2 text-gray-500" /> Checkbox</button>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center"><Settings className="w-4 h-4 mr-2" /> Styling</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Theme Color</label>
              <input type="color" value={styling.primaryColor} onChange={e => setStyling({...styling, primaryColor: e.target.value})} className="w-full h-8 cursor-pointer rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Font Family</label>
              <select value={styling.fontFamily} onChange={e => setStyling({...styling, fontFamily: e.target.value})} className="w-full text-sm border-gray-300 rounded-md">
                <option value="Inter">Inter</option>
                <option value="Roboto">Roboto</option>
                <option value="serif">Serif</option>
                <option value="monospace">Monospace</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Alignment</label>
              <select value={styling.alignment} onChange={e => setStyling({...styling, alignment: e.target.value})} className="w-full text-sm border-gray-300 rounded-md">
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 min-h-[600px]" style={{ fontFamily: styling.fontFamily, textAlign: styling.alignment }}>
          <div className="mb-8 border-b border-gray-100 pb-6">
            <input 
              type="text" 
              value={title} 
              onChange={e => setTitle(e.target.value)}
              className="text-3xl font-bold text-gray-900 w-full border-none focus:ring-0 p-0 mb-2 bg-transparent"
              placeholder="Form Title"
              style={{ textAlign: styling.alignment }}
            />
            <textarea 
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="text-gray-500 w-full border-none focus:ring-0 p-0 resize-none bg-transparent"
              placeholder="Form description (optional)"
              rows={2}
              style={{ textAlign: styling.alignment }}
            />
          </div>

          <div className="flex flex-wrap -mx-2">
            {fields.map((field, index) => (
              <div key={field.id} className={`px-2 mb-6 ${field.width === 'half' ? 'w-full md:w-1/2' : 'w-full'}`}>
                <div className="relative group border border-dashed border-transparent hover:border-gray-300 p-4 rounded-lg transition h-full bg-white">
                  <button onClick={() => removeField(field.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"><Trash2 className="w-4 h-4" /></button>
                
                <div className="flex items-center mb-2">
                  <input 
                    type="text" 
                    value={field.label}
                    onChange={e => updateField(field.id, { label: e.target.value })}
                    className="font-medium text-gray-900 border-none focus:ring-0 p-0 bg-transparent flex-1"
                  />
                  <label className="flex items-center text-xs text-gray-500 ml-4 whitespace-nowrap">
                    <input type="checkbox" checked={field.required} onChange={e => updateField(field.id, { required: e.target.checked })} className="mr-1 rounded text-blue-600 focus:ring-blue-500" />
                    Required
                  </label>
                  <select 
                    value={field.width || 'full'} 
                    onChange={e => updateField(field.id, { width: e.target.value })}
                    className="ml-4 text-xs border border-gray-200 rounded-md text-gray-600 p-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="full">Full Width</option>
                    <option value="half">Half Width</option>
                  </select>
                </div>

                <div className="mt-2 text-left">
                  {field.type === 'text' && <input type="text" disabled className="w-full bg-gray-50 border border-gray-200 rounded-md p-2 text-gray-400 cursor-not-allowed" placeholder="Short answer text" />}
                  {field.type === 'textarea' && <textarea disabled className="w-full bg-gray-50 border border-gray-200 rounded-md p-2 text-gray-400 cursor-not-allowed h-20" placeholder="Long answer text" />}
                  
                  {(field.type === 'dropdown' || field.type === 'radio') && (
                    <div className="space-y-2 pl-2">
                      {field.options.map((opt, i) => (
                        <div key={i} className="flex items-center">
                          {field.type === 'radio' && <div className="w-4 h-4 rounded-full border border-gray-300 mr-2 flex-shrink-0" />}
                          {field.type === 'dropdown' && <span className="text-gray-400 text-xs mr-2">{i + 1}.</span>}
                          <input 
                            type="text" 
                            value={opt} 
                            onChange={e => updateOption(field.id, i, e.target.value)}
                            className="text-sm text-gray-700 border-none focus:ring-0 p-0 bg-transparent flex-1"
                          />
                          <button onClick={() => removeOption(field.id, i)} className="text-gray-300 hover:text-red-400 ml-2"><Trash2 className="w-3 h-3" /></button>
                        </div>
                      ))}
                      <button onClick={() => addOption(field.id)} className="text-sm text-blue-600 hover:underline flex items-center mt-2"><Plus className="w-3 h-3 mr-1" /> Add Option</button>
                    </div>
                  )}
                  {field.type === 'checkbox' && (
                    <div className="flex items-center pl-2">
                      <div className="w-4 h-4 rounded border border-gray-300 mr-2 flex-shrink-0" />
                      <span className="text-gray-400 text-sm">User can check this box</span>
                    </div>
                  )}
                </div>
              </div>
              </div>
            ))}
            
            {fields.length === 0 && (
              <div className="w-full text-center py-12 text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                <Type className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>Click a field type in the sidebar to add it to your form.</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-6 flex justify-end">
          <button 
            onClick={handleSave} 
            disabled={isSubmitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition disabled:opacity-50"
            style={{ backgroundColor: styling.primaryColor }}
          >
            {isSubmitting ? 'Saving...' : 'Update Form'}
          </button>
        </div>
      </div>
    </div>
  );
}
