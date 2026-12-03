
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./database');

const studentRoutes = require('./routes/studentRoutes');
const resultRoutes = require('./routes/resultRoutes');
const authMiddleware = require('./middleware/authMiddleware');

dotenv.config();

const app = express();

app.use(express.json());

// Authentication Routes
app.use('/api/auth', require('./register'));
app.use('/api/auth', require('./login'));

// Protected Student and Result Routes
app.use('/api/students', authMiddleware, studentRoutes);
app.use('/api/results', authMiddleware, resultRoutes);

// Protected Profile Route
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
    console.log('Starting server...');

    await connectDB();

    console.log('Database connection completed.');

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
