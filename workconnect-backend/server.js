const cors = require('cors');
const dotenv = require('dotenv');
const express = require('express');
const mongoose = require('mongoose');

const jobRoutes = require('./routes/job');
const authRoutes = require('./routes/auth');
const applicationRoutes = require('./routes/application');
const uploadRoutes = require('./routes/upload');
const userDashboardRoute = require('./routes/userDashboard');
const adminRoutes = require('./routes/admin');



const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());
app.use('/api', adminRoutes);
app.use('/api', uploadRoutes);
app.use('/api/user', userDashboardRoute);
app.use('/uploads', express.static('uploads'));
app.use('/api/blogs', require('./routes/blogs'));



app.use('/api/jobs', jobRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', require('./routes/admin'));
app.use('/api/applications', applicationRoutes);
app.use('/api/employer', require('./routes/employer'));
app.use('/api/applications', require('./routes/application'));
app.use('/api/admin/analytics', require('./routes/admin-analytics'));



mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected');
  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server is running on port ${process.env.PORT || 5000}`);
  });
}).catch((err) => console.error(err));
