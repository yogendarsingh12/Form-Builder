const express = require('express');
const router = express.Router();
const Form = require('../models/Form');
const Submission = require('../models/Submission');

// GET all forms
router.get('/', async (req, res) => {
  try {
    const forms = await Form.find({}).sort({ createdAt: -1 });
    res.json(forms);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch forms' });
  }
});

// POST create form
router.post('/', async (req, res) => {
  try {
    const form = await Form.create(req.body);
    res.status(201).json(form);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create form' });
  }
});

// GET single form
router.get('/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ error: 'Form not found' });
    res.json(form);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch form' });
  }
});

// PUT update form
router.put('/:id', async (req, res) => {
  try {
    const form = await Form.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!form) return res.status(404).json({ error: 'Form not found' });
    res.json(form);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update form' });
  }
});

// DELETE form
router.delete('/:id', async (req, res) => {
  try {
    await Form.findByIdAndDelete(req.params.id);
    res.json({ message: 'Form deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete form' });
  }
});

// GET form submissions
router.get('/:id/submissions', async (req, res) => {
  try {
    const submissions = await Submission.find({ formId: req.params.id }).sort({ createdAt: -1 });
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch submissions' });
  }
});

// POST form submission
router.post('/:id/submissions', async (req, res) => {
  try {
    const submission = await Submission.create({
      formId: req.params.id,
      answers: req.body
    });
    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit form' });
  }
});

module.exports = router;
