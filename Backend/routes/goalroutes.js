import { Router } from 'express';
import {
    createGoal,
    deleteGoal,
    getGoal,
    getGoals,
    updateGoal,
} from '../controllers/goalcontroller.js';

const router = Router();

router.route('/').get(getGoals).post(createGoal);
router.route('/:id').get(getGoal).patch(updateGoal).delete(deleteGoal);

export default router;
