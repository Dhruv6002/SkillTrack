import Skill from '../models/skill.js';

function pickSkillFields(body) {
    const fields = {};
    for (const field of ['name', 'category', 'progress']) {
        if (Object.prototype.hasOwnProperty.call(body, field)) {
            fields[field] = body[field];
        }
    }
    return fields;
}

export async function getSkills(req, res, next) {
    try {
        const skills = await Skill.find({ user: req.userId }).sort({ createdAt: -1 });
        res.json(skills);
    } catch (error) {
        next(error);
    }
}

export async function getSkill(req, res, next) {
    try {
        const skill = await Skill.findOne({ _id: req.params.id, user: req.userId });
        if (!skill) {
            return res.status(404).json({ message: 'Skill not found' });
        }
        res.json(skill);
    } catch (error) {
        next(error);
    }
}

export async function createSkill(req, res, next) {
    try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({ message: 'A JSON request body is required' });
        }

        const skill = await Skill.create({
            ...pickSkillFields(req.body),
            user: req.userId,
        });
        res.status(201).json(skill);
    } catch (error) {
        next(error);
    }
}

export async function updateSkill(req, res, next) {
    try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({ message: 'A JSON request body is required' });
        }
        const updates = pickSkillFields(req.body);
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: 'At least one skill field is required' });
        }

        const skill = await Skill.findOneAndUpdate(
            { _id: req.params.id, user: req.userId },
            updates,
            {
                new: true,
                runValidators: true,
            }
        );
        if (!skill) {
            return res.status(404).json({ message: 'Skill not found' });
        }
        res.json(skill);
    } catch (error) {
        next(error);
    }
}

export async function deleteSkill(req, res, next) {
    try {
        const skill = await Skill.findOneAndDelete({
            _id: req.params.id,
            user: req.userId,
        });
        if (!skill) {
            return res.status(404).json({ message: 'Skill not found' });
        }
        res.status(204).end();
    } catch (error) {
        next(error);
    }
}
