import { useState } from 'react';

function Goals({ goals, onAddGoal, onToggleGoal, onDeleteGoal }) {
    const [newGoal, setNewGoal] = useState('');
    const [error, setError] = useState('');

    async function addGoal(event) {
        event.preventDefault();

        const title = newGoal.trim();
        if (title === '') {
            setError('Please enter a goal.');
            return;
        }

        setError('');
        try {
            await onAddGoal(title);
            setNewGoal('');
        } catch (requestError) {
            setError(requestError.message);
        }
    }

    async function toggleGoal(goal) {
        setError('');
        try {
            await onToggleGoal(goal);
        } catch (requestError) {
            setError(requestError.message);
        }
    }

    async function deleteGoal(goalId) {
        setError('');
        try {
            await onDeleteGoal(goalId);
        } catch (requestError) {
            setError(requestError.message);
        }
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-950 px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto w-full max-w-3xl">
                <header className="mb-10 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-200">
                        Your next chapter starts here
                    </p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                        Learning Goals
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-violet-100 sm:text-lg">
                        Set your learning goals, build momentum, and keep track of your progress.
                    </p>
                </header>

                <section className="mb-6 rounded-2xl border border-white/60 bg-white p-6 shadow-2xl shadow-purple-950/30 sm:p-8">
                    <h2 className="text-xl font-bold text-slate-900">Add a new goal</h2>
                    <p className="mt-1 text-sm text-slate-500">
                        What would you like to learn next?
                    </p>
                    <form
                        onSubmit={addGoal}
                        className="mt-5 flex flex-col gap-3 sm:flex-row"
                    >
                        <label htmlFor="new-goal" className="sr-only">
                            New learning goal
                        </label>
                        <input
                            id="new-goal"
                            type="text"
                            value={newGoal}
                            onChange={(event) => setNewGoal(event.target.value)}
                            placeholder="For example, learn React hooks"
                            className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                        />
                        <button
                            type="submit"
                            className="rounded-xl bg-violet-700 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-800 focus:outline-none focus:ring-4 focus:ring-violet-200"
                        >
                            Add goal
                        </button>
                    </form>
                    {error && (
                        <p role="alert" className="mt-3 text-sm text-rose-700">
                            {error}
                        </p>
                    )}
                </section>

                <section className="rounded-2xl border border-white/60 bg-white p-6 shadow-2xl shadow-purple-950/30 sm:p-8">
                    <div className="mb-5 flex items-center justify-between gap-4">
                        <h2 className="text-xl font-bold text-slate-900">Your goals</h2>
                        <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-800">
                            {goals.length} {goals.length === 1 ? 'goal' : 'goals'}
                        </span>
                    </div>

                    {goals.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-violet-200 bg-violet-50 px-4 py-8 text-center text-slate-600">
                            Your list is empty for now. Add a goal above to get started.
                        </p>
                    ) : (
                        <ul className="space-y-3">
                            {goals.map((goal) => (
                                <li
                                    key={goal._id}
                                    className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <span
                                        className={`min-w-0 break-words font-medium ${
                                            goal.completed
                                                ? 'text-slate-400 line-through'
                                                : 'text-slate-800'
                                        }`}
                                    >
                                        {goal.title}
                                    </span>
                                    <div className="flex shrink-0 gap-2">
                                        <button
                                            type="button"
                                            onClick={() => toggleGoal(goal)}
                                            className="rounded-lg bg-violet-100 px-3 py-2 text-sm font-semibold text-violet-800 transition hover:bg-violet-200 focus:outline-none focus:ring-4 focus:ring-violet-100"
                                        >
                                            {goal.completed ? 'Undo' : 'Complete'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => deleteGoal(goal._id)}
                                            className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 focus:outline-none focus:ring-4 focus:ring-rose-100"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </main>
    );
}

export default Goals;
