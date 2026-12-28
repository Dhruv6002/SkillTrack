import User from '../models/user.js';

export async function getCurrentUser(req, res, next) {
    try {
        const user = await User.findById(req.userId).select('name email');
        if (!user) {
            return res.status(404).json({ message: 'Account not found' });
        }
        return res.json({
            id: user._id.toString(),
            name: user.name,
            email: user.email,
        });
    } catch (error) {
        return next(error);
    }
}
