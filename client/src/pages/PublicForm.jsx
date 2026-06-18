import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';

export default function PublicForm() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    fetchForm();
  }, [id]);

  const fetchForm = async () => {
    try {
      const res = await fetch(`/api/forms/${id}`);
      if (res.ok) {
        const data = await res.json();
        setForm(data);
      }
    } catch (error) {
      console.error('Failed to fetch form', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      const res = await fetch(`/api/forms/${id}/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert('Failed to submit form. Please try again.');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred during submission.');
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="animate-pulse flex flex-col items-center"><div className="h-8 w-8 bg-gray-200 rounded-full mb-4"></div><div className="text-gray-400">Loading form...</div></div></div>;
  if (!form) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500">Form not found or is unavailable.</div>;

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4" style={{ fontFamily: form.styling?.fontFamily }}>
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center border-t-4" style={{ borderColor: form.styling?.primaryColor }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: `${form.styling?.primaryColor}20`, color: form.styling?.primaryColor }}>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
          <p className="text-gray-500">Your response has been successfully submitted.</p>
        </div>
      </div>
    );
  }

  const { title, description, fields, styling } = form;
  const pColor = styling?.primaryColor || '#3b82f6';

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8" style={{ fontFamily: styling?.fontFamily }}>
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden border-t-8" style={{ borderColor: pColor }}>
        <div className="p-8 sm:p-10 border-b border-gray-100" style={{ textAlign: styling?.alignment }}>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
          {description && <p className="text-gray-600 whitespace-pre-wrap">{description}</p>}
        </div>

        <div className="p-8 sm:p-10">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-wrap -mx-3">
            {fields.map((field) => (
              <div key={field.id} className={`px-3 mb-8 ${field.width === 'half' ? 'w-full md:w-1/2' : 'w-full'}`}>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-900">
                    {field.label} {field.required && <span className="text-red-500">*</span>}
                  </label>
                
                {field.type === 'text' && (
                  <input
                    type="text"
                    {...register(field.id, { required: field.required })}
                    className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 transition"
                    style={{ focusRingColor: pColor }}
                    placeholder="Your answer"
                  />
                )}
                
                {field.type === 'textarea' && (
                  <textarea
                    {...register(field.id, { required: field.required })}
                    className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 transition h-32 resize-y"
                    placeholder="Your answer"
                  />
                )}

                {field.type === 'dropdown' && (
                  <select
                    {...register(field.id, { required: field.required })}
                    className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 transition bg-white"
                  >
                    <option value="">Select an option</option>
                    {field.options.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                )}

                {field.type === 'radio' && (
                  <div className="space-y-3 mt-2">
                    {field.options.map((opt, i) => (
                      <label key={i} className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          value={opt}
                          {...register(field.id, { required: field.required })}
                          className="w-5 h-5 border-gray-300 focus:ring-2"
                          style={{ accentColor: pColor }}
                        />
                        <span className="text-gray-700">{opt}</span>
                      </label>
                    ))}
                  </div>
                )}

                {field.type === 'checkbox' && (
                  <label className="flex items-start space-x-3 cursor-pointer mt-2">
                    <input
                      type="checkbox"
                      {...register(field.id, { required: field.required })}
                      className="w-5 h-5 rounded border-gray-300 focus:ring-2 mt-0.5"
                      style={{ accentColor: pColor }}
                    />
                    <span className="text-gray-700">Check to confirm</span>
                  </label>
                )}

                {errors[field.id] && (
                  <p className="text-sm text-red-500 mt-1 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    This field is required
                  </p>
                )}
                </div>
              </div>
            ))}

            <div className="pt-6 px-3 w-full border-t border-gray-100 flex items-center justify-between">
              <p className="text-xs text-gray-400">Powered by FormBuilder</p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 rounded-md text-white font-semibold shadow-sm hover:shadow-md transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center"
                style={{ backgroundColor: pColor }}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Submitting...
                  </>
                ) : 'Submit Response'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
