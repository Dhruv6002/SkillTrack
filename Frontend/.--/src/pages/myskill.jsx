import { useState } from 'react';
import Skillset from '../components/skillset.jsx';

function MySkill({ skills, onAddSkill }) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [progress, setProgress] = useState('0');
    const [error, setError] = useState('');

    async function addSkill(event) {
        event.preventDefault();

        if (name.trim() === '' || category.trim() === '') {
            setError('Enter a skill name and category.');
            return;
        }

        const progressValue = Number(progress);
        if (!Number.isFinite(progressValue) || progressValue < 0 || progressValue > 100) {
            setError('Progress must be between 0 and 100.');
            return;
        }

        setError('');
        try {
            await onAddSkill({
                name: name.trim(),
                category: category.trim(),
                progress: progressValue,
            });
            setName('');
            setCategory('');
            setProgress('0');
        } catch (requestError) {
            setError(requestError.message);
        }
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-950 px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto w-full max-w-3xl">
                <header className="mb-10 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-200">
                        Build your skills, one step at a time
                    </p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                        My Skills
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-violet-100 sm:text-lg">
                        Keep track of what you know and how far you have progressed.
                    </p>
                </header>

                <section className="mb-6 rounded-2xl border border-white/60 bg-white p-6 shadow-2xl shadow-purple-950/30 sm:p-8">
                    <h2 className="text-xl font-bold text-slate-900">Add a skill</h2>
                    <p className="mt-1 text-sm text-slate-500">
                        Add a skill and its current progress.
                    </p>
                    <form
                        onSubmit={addSkill}
                        className="mt-5 grid gap-3 sm:grid-cols-2"
                    >
                        <label className="sr-only" htmlFor="skill-name">
                            Skill name
                        </label>
                        <input
                            id="skill-name"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Skill name"
                            className="min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                        />
                        <label className="sr-only" htmlFor="skill-category">
                            Skill category
                        </label>
                        <input
                            id="skill-category"
                            type="text"
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                            placeholder="Category (e.g. Frontend)"
                            className="min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                        />
                        <label className="sr-only" htmlFor="skill-progress">
                            Progress percentage
                        </label>
                        <input
                            id="skill-progress"
                            type="number"
                            min="0"
                            max="100"
                            value={progress}
                            onChange={(event) => setProgress(event.target.value)}
                            placeholder="Progress (0-100)"
                            className="min-w-0 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                        />
                        <button
                            type="submit"
                            className="rounded-xl bg-violet-700 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-800 focus:outline-none focus:ring-4 focus:ring-violet-200"
                        >
                            Add skill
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
                        <h2 className="text-xl font-bold text-slate-900">Your skills</h2>
                        <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-800">
                            {skills.length} {skills.length === 1 ? 'skill' : 'skills'}
                        </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {skills.map((skill) => (
                            <Skillset
                                key={skill._id}
                                name={skill.name}
                                category={skill.category}
                                progress={skill.progress}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}

export default MySkill;
