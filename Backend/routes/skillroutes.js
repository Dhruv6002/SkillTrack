import { Router } from 'express';
import {
    createSkill,
    deleteSkill,
    getSkill,
    getSkills,
    updateSkill,
} from '../controllers/skillcontroller.js';

const router = Router();

router.route('/').get(getSkills).post(createSkill);
router.route('/:id').get(getSkill).patch(updateSkill).delete(deleteSkill);

export default router;
