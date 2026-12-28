import Skillset from '../components/skillset.jsx';

function Dashboard({ skills, goals }) {
    const totalProgress = skills.reduce(
        (total, skill) => total + skill.progress,
        0
    );
    const averageProgress =
        skills.length === 0 ? 0 : Math.round(totalProgress / skills.length);

    const statistics = [
        { label: 'Skills tracked', value: skills.length },
        { label: 'Goals tracked', value: goals.length },
        { label: 'Average progress', value: `${averageProgress}%` },
    ];

    return (
        <main className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-950 px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto w-full max-w-3xl">
                <header className="mb-10 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-200">
                        SkillTrack overview
                    </p>
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                        Dashboard
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-violet-100 sm:text-lg">
                        Summary of tracked skills, learning goals, and progress.
                    </p>
                </header>

                <section
                    aria-label="Learning statistics"
                    className="mb-6 grid gap-4 sm:grid-cols-3"
                >
                    {statistics.map((statistic) => (
                        <div
                            key={statistic.label}
                            className="rounded-2xl border border-white/60 bg-white p-5 text-center shadow-xl shadow-purple-950/30"
                        >
                            <p className="text-sm font-medium text-slate-500">
                                {statistic.label}
                            </p>
                            <p className="mt-2 text-3xl font-bold text-violet-800">
                                {statistic.value}
                            </p>
                        </div>
                    ))}
                </section>

                <section className="mb-6 rounded-2xl border border-white/60 bg-white p-6 shadow-2xl shadow-purple-950/30 sm:p-8">
                    <div className="mb-5 flex items-center justify-between gap-4">
                        <h2 className="text-xl font-bold text-slate-900">
                            Tracked skills
                        </h2>
                        <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-800">
                            {skills.length} {skills.length === 1 ? 'skill' : 'skills'}
                        </span>
                    </div>
                    {skills.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-violet-200 bg-violet-50 px-4 py-8 text-center text-slate-600">
                            No skills have been added.
                        </p>
                    ) : (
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
                    )}
                </section>

                <section className="rounded-2xl border border-white/60 bg-white p-6 shadow-2xl shadow-purple-950/30 sm:p-8">
                    <div className="mb-5 flex items-center justify-between gap-4">
                        <h2 className="text-xl font-bold text-slate-900">
                            Learning goals
                        </h2>
                        <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-semibold text-violet-800">
                            {goals.length} {goals.length === 1 ? 'goal' : 'goals'}
                        </span>
                    </div>
                    {goals.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-violet-200 bg-violet-50 px-4 py-8 text-center text-slate-600">
                            No learning goals have been added.
                        </p>
                    ) : (
                        <ul className="space-y-3">
                            {goals.map((goal) => (
                                <li
                                    key={goal._id}
                                    className="rounded-xl border border-slate-200 p-4 text-slate-700"
                                >
                                    {goal.title}
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </main>
    );
}

export default Dashboard;
