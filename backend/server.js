
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./database');
const studentRoutes = require('./routes/studentRoutes');
const resultRoutes = require('./routes/resultRoutes');

dotenv.config();

const app = express();

app.use(express.json());

// Student Routes
app.use('/api/students', studentRoutes);

// Result Routes
app.use('/api/results', resultRoutes);

// Authentication Routes
app.use('/api/auth', require('./register'));
app.use('/api/auth', require('./login'));

// Authentication Middleware
const authMiddleware = require('./middleware/authMiddleware');

// Protected Route
app.get('/api/profile', authMiddleware, (req, res) => {
    res.json({
        message: 'Welcome! You are authenticated.',
        user: req.user
    });
});

// Test Route
app.get('/', (req, res) => {
    res.send('Student Result Management System API is running');
});

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
