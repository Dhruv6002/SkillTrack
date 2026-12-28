import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import connectDB from './config/db.js';
import goalRoutes from './routes/goalroutes.js';
import skillRoutes from './routes/skillroutes.js';
import userRoutes from './routes/userroutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(
    cors({
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
    })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api/users', userRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/goals', goalRoutes);

app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.name === 'ValidationError') {
        return res.status(400).json({ message: error.message });
    }
    if (error.name === 'CastError') {
        return res.status(400).json({ message: 'Invalid resource ID' });
    }
    if (error.code === 11000) {
        return res.status(409).json({ message: 'Email already exists' });
    }

    console.error(error);
    return res.status(500).json({ message: 'Internal server error' });
});

async function startServer() {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`SkillTrack API listening on port ${port}`);
        });
    } catch (error) {
        console.error('Unable to start the API:', error);
        process.exit(1);
    }
}

startServer();
