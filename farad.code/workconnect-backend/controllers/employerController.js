const Employer = require('../models/Employer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { companyName, contactEmail, password } = req.body;

    const existingEmployer = await Employer.findOne({ contactEmail });
    if (existingEmployer) return res.status(400).json({ message: 'Employer already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newEmployer = new Employer({
      companyName,
      contactEmail,
      password: hashedPassword
    });

    await newEmployer.save();
    res.status(201).json({ message: 'Employer registered successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { contactEmail, password } = req.body;

    const employer = await Employer.findOne({ contactEmail });
    if (!employer) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, employer.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: employer._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ token, employer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
