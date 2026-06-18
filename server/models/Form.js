const mongoose = require('mongoose');

const FieldSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, enum: ['text', 'textarea', 'dropdown', 'checkbox', 'radio'], required: true },
  label: { type: String, required: true },
  options: [{ type: String }],
  required: { type: Boolean, default: false },
  width: { type: String, enum: ['full', 'half'], default: 'full' }
});

const FormSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  fields: [FieldSchema],
  styling: {
    primaryColor: { type: String, default: '#3b82f6' },
    fontFamily: { type: String, default: 'Inter' },
    alignment: { type: String, enum: ['left', 'center', 'right'], default: 'left' }
  }
}, { timestamps: true });

module.exports = mongoose.model('Form', FormSchema);
