const express = require('express');
const router = express.Router();
const Gig = require('../models/Gig');
const requireAuth = require('../middleware/auth');

// get all gigs (public)
router.get('/', async (req, res) => {
  try {
    const gigs = await Gig.find().sort({ createdAt: -1 });
    res.json(gigs);
  } catch (err) {
    res.status(500).json({ message: 'Error loading gigs' });
  }
});

// get one gig by id (public)
router.get('/:id', async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }
    res.json(gig);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ message: 'Gig not found' });
    }
    res.status(500).json({ message: 'Error loading gig' });
  }
});

// create a new gig (logged in only)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, category, location, budget, description, postedBy } = req.body;
    const gig = await Gig.create({
      title,
      category,
      location,
      budget,
      description,
      postedBy: postedBy || req.user.name
    });
    res.status(201).json(gig);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Error creating gig' });
  }
});

// update a gig (logged in only)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { title, category, location, budget, description, postedBy } = req.body;
    const gig = await Gig.findByIdAndUpdate(
      req.params.id,
      { title, category, location, budget, description, postedBy },
      { new: true, runValidators: true }
    );
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }
    res.json(gig);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: 'Error updating gig' });
  }
});

// delete a gig (logged in only)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const gig = await Gig.findByIdAndDelete(req.params.id);
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }
    res.json({ message: 'Gig deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting gig' });
  }
});

module.exports = router;