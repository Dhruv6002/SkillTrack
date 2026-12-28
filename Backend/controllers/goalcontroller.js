import Goal from '../models/goal.js';

export async function getGoals(req, res, next) {
    try {
        const goals = await Goal.find().sort({ createdAt: -1 });
        res.json(goals);
    } catch (error) {
        next(error);
    }
}

export async function getGoal(req, res, next) {
    try {
        const goal = await Goal.findById(req.params.id);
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
        const goal = await Goal.create(req.body);
        res.status(201).json(goal);
    } catch (error) {
        next(error);
    }
}

export async function updateGoal(req, res, next) {
    try {
        const goal = await Goal.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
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
        const goal = await Goal.findByIdAndDelete(req.params.id);
        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }
        res.status(204).end();
    } catch (error) {
        next(error);
    }
}
