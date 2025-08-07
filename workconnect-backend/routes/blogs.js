const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const verifyAdmin = require('../middleware/verifyAdmin');

// GET all blogs
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching blogs' });
  }
});

// CREATE new blog (Admin only)
router.post('/', verifyAdmin, async (req, res) => {
  const { title, author, content, language } = req.body;

  try {
    const blog = new Blog({ title, author, content, language });
    await blog.save();
    res.status(201).json({ msg: 'Blog post created', blog });
  } catch (err) {
    res.status(500).json({ msg: 'Error creating blog post' });
  }
});

// UPDATE a blog post (Admin only)
router.put('/:id', verifyAdmin, async (req, res) => {
  const { title, author, content, language } = req.body;

  try {
    const updated = await Blog.findByIdAndUpdate(
      req.params.id,
      { title, author, content, language },
      { new: true }
    );
    res.json({ msg: 'Blog updated', blog: updated });
  } catch (err) {
    res.status(500).json({ msg: 'Error updating blog' });
  }
});

// DELETE a blog post (Admin only)
router.delete('/:id', verifyAdmin, async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Error deleting blog' });
  }
});

module.exports = router;
