import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
    const authorization = req.get('authorization') || '';
    const match = authorization.match(/^Bearer\s+(\S+)$/i);

    if (!match) {
        return res.status(401).json({ message: 'Authentication required' });
    }

    try {
        const payload = jwt.verify(match[1], process.env.JWT_SECRET);
        if (typeof payload !== 'object' || typeof payload.sub !== 'string') {
            return res.status(401).json({ message: 'Invalid authentication token' });
        }

        req.userId = payload.sub;
        return next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Invalid or expired authentication token' });
        }
        return next(error);
    }
}
