import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        completed: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const Goal = mongoose.model('Goal', goalSchema);

export default Goal;
