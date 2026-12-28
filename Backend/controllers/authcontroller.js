import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';

function createAuthResponse(user) {
    const token = jwt.sign({}, process.env.JWT_SECRET, {
        subject: user._id.toString(),
        expiresIn: '7d',
    });

    return {
        token,
        user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
        },
    };
}

function isObjectBody(body) {
    return body !== null && typeof body === 'object' && !Array.isArray(body);
}

export async function register(req, res, next) {
    try {
        if (!isObjectBody(req.body)) {
            return res.status(400).json({ message: 'A JSON request body is required' });
        }

        const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
        const email = typeof req.body.email === 'string'
            ? req.body.email.trim().toLowerCase()
            : '';
        const password = typeof req.body.password === 'string' ? req.body.password : '';

        if (!name || name.length > 80) {
            return res.status(400).json({ message: 'Name must be between 1 and 80 characters' });
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
            return res.status(400).json({ message: 'A valid email address is required' });
        }
        const passwordBytes = Buffer.byteLength(password, 'utf8');
        if (passwordBytes < 8 || passwordBytes > 72) {
            return res.status(400).json({ message: 'Password must be 8 to 72 bytes long' });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const user = await User.create({ name, email, passwordHash });
        return res.status(201).json(createAuthResponse(user));
    } catch (error) {
        return next(error);
    }
}

export async function login(req, res, next) {
    try {
        if (!isObjectBody(req.body)) {
            return res.status(400).json({ message: 'A JSON request body is required' });
        }

        const email = typeof req.body.email === 'string'
            ? req.body.email.trim().toLowerCase()
            : '';
        const password = typeof req.body.password === 'string' ? req.body.password : '';

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const user = await User.findOne({ email }).select('+passwordHash');
        if (
            !user ||
            !user.passwordHash ||
            !(await bcrypt.compare(password, user.passwordHash))
        ) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        return res.json(createAuthResponse(user));
    } catch (error) {
        return next(error);
    }
}
