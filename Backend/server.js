import { randomBytes } from 'node:crypto';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { requireAuth } from './middleware/auth.js';
import connectDB from './config/db.js';
import { setServers } from 'node:dns';
import authRoutes from './routes/authroutes.js';
import goalRoutes from './routes/goalroutes.js';
import skillRoutes from './routes/skillroutes.js';
import userRoutes from './routes/userroutes.js';

dotenv.config();

if (process.env.NODE_ENV !== 'production') {
    // Work around local DNS resolvers that refuse MongoDB SRV lookups.
    setServers(['8.8.8.8', '8.8.4.4']);
}

const app = express();
const port = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === 'production';

if (!process.env.JWT_SECRET) {
    if (isProduction) {
        throw new Error('JWT_SECRET must be configured in production');
    }
    process.env.JWT_SECRET = randomBytes(32).toString('hex');
}
if (isProduction && Buffer.byteLength(process.env.JWT_SECRET, 'utf8') < 32) {
    throw new Error('JWT_SECRET must be at least 32 bytes in production');
}

const clientOrigins = (process.env.CLIENT_URL || (isProduction ? '' : 'http://localhost:5173'))
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
    .map((origin) => {
        const url = new URL(origin);
        if (isProduction && url.protocol !== 'https:') {
            throw new Error('CLIENT_URL origins must use HTTPS in production');
        }
        return url.origin;
    });

if (isProduction && clientOrigins.length === 0) {
    throw new Error('CLIENT_URL must contain the deployed frontend origin in production');
}

if (isProduction) {
    app.set('trust proxy', 1);
}
app.disable('x-powered-by');
app.use(helmet());
app.use(
    cors({
        origin(origin, callback) {
            if (!origin || clientOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error('Origin is not allowed by CORS'));
        },
    })
);
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.status(connected ? 200 : 503).json({
        status: connected ? 'ok' : 'unavailable',
    });
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/users', requireAuth, userRoutes);
app.use('/api/skills', requireAuth, skillRoutes);
app.use('/api/goals', requireAuth, goalRoutes);

app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.message === 'Origin is not allowed by CORS') {
        return res.status(403).json({ message: 'Origin is not allowed' });
    }
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Invalid JSON request body' });
    }
    if (error.type === 'entity.too.large') {
        return res.status(413).json({ message: 'Request body is too large' });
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
        const server = app.listen(port, () => {
            console.log(`SkillTrack API listening on port ${port}`);
        });

        const shutdown = (signal) => {
            console.log(`Received ${signal}; shutting down`);
            server.close(() => {
                mongoose.disconnect().catch((error) => {
                    console.error('Unable to close the MongoDB connection:', error);
                    process.exitCode = 1;
                });
            });
        };
        process.once('SIGTERM', () => shutdown('SIGTERM'));
        process.once('SIGINT', () => shutdown('SIGINT'));
    } catch (error) {
        console.error('Unable to start the API:', error);
        process.exit(1);
    }
}

startServer();
