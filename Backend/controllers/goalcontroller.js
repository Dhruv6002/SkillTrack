import Goal from '../models/goal.js';

function pickGoalFields(body) {
    const fields = {};
    for (const field of ['title', 'completed']) {
        if (Object.prototype.hasOwnProperty.call(body, field)) {
            fields[field] = body[field];
        }
    }
    return fields;
}

export async function getGoals(req, res, next) {
    try {
        const goals = await Goal.find({ user: req.userId }).sort({ createdAt: -1 });
        res.json(goals);
    } catch (error) {
        next(error);
    }
}

export async function getGoal(req, res, next) {
    try {
        const goal = await Goal.findOne({ _id: req.params.id, user: req.userId });
        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }
        res.json(goal);
    } catch (error) {
        next(error);
    }
}

export async function createGoal(req, res, next) {
    try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({ message: 'A JSON request body is required' });
        }

        const goal = await Goal.create({
            ...pickGoalFields(req.body),
            user: req.userId,
        });
        res.status(201).json(goal);
    } catch (error) {
        next(error);
    }
}

export async function updateGoal(req, res, next) {
    try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({ message: 'A JSON request body is required' });
        }
        const updates = pickGoalFields(req.body);
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: 'At least one goal field is required' });
        }

        const goal = await Goal.findOneAndUpdate(
            { _id: req.params.id, user: req.userId },
            updates,
            {
                new: true,
                runValidators: true,
            }
        );
        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }
        res.json(goal);
    } catch (error) {
        next(error);
    }
}

export async function deleteGoal(req, res, next) {
    try {
        const goal = await Goal.findOneAndDelete({
            _id: req.params.id,
            user: req.userId,
        });
        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }
        res.status(204).end();
    } catch (error) {
        next(error);
    }
}
