import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import {
    clearAuthToken,
    createGoal,
    createSkill,
    deleteGoal as removeGoal,
    getAuthToken,
    getCurrentUser,
    getGoals,
    getSkills,
    setAuthToken,
    updateGoal,
} from './api.js';
import Sidebar from './components/sidebar.jsx';
import AuthScreen from './pages/authscreen.jsx';
import Dashboard from './pages/dashboard.jsx';
import MySkill from './pages/myskill.jsx';
import Goals from './pages/goals.jsx';

function App() {
    const [authState, setAuthState] = useState(() =>
        getAuthToken() ? 'loading' : 'signedOut'
    );
    const [user, setUser] = useState(null);
    const [skills, setSkills] = useState([]);
    const [goals, setGoals] = useState([]);
    const [startupError, setStartupError] = useState('');

    useEffect(() => {
        function handleUnauthorized() {
            clearAuthToken();
            setUser(null);
            setSkills([]);
            setGoals([]);
            setAuthState('signedOut');
        }

        window.addEventListener('skilltrack:unauthorized', handleUnauthorized);
        return () => {
            window.removeEventListener('skilltrack:unauthorized', handleUnauthorized);
        };
    }, []);

    useEffect(() => {
        let active = true;

        if (!getAuthToken()) {
            return () => {
                active = false;
            };
        }

        Promise.all([getCurrentUser(), getSkills(), getGoals()])
            .then(([currentUser, currentSkills, currentGoals]) => {
                if (!active) {
                    return;
                }
                setUser(currentUser);
                setSkills(currentSkills);
                setGoals(currentGoals);
                setAuthState('ready');
            })
            .catch((error) => {
                if (!active) {
                    return;
                }
                if (error.status === 401) {
                    clearAuthToken();
                    setAuthState('signedOut');
                    return;
                }
                setStartupError(error.message);
                setAuthState('error');
            });

        return () => {
            active = false;
        };
    }, []);

    async function handleAuthenticated(response) {
        setAuthToken(response.token);
        setAuthState('loading');
        setStartupError('');

        try {
            const [currentUser, currentSkills, currentGoals] = await Promise.all([
                getCurrentUser(),
                getSkills(),
                getGoals(),
            ]);
            setUser(currentUser);
            setSkills(currentSkills);
            setGoals(currentGoals);
            setAuthState('ready');
        } catch (error) {
            if (error.status === 401) {
                clearAuthToken();
                setAuthState('signedOut');
            } else {
                setStartupError(error.message);
                setAuthState('error');
            }
        }
    }

    async function retryLoading() {
        setStartupError('');
        setAuthState('loading');
        try {
            const [currentUser, currentSkills, currentGoals] = await Promise.all([
                getCurrentUser(),
                getSkills(),
                getGoals(),
            ]);
            setUser(currentUser);
            setSkills(currentSkills);
            setGoals(currentGoals);
            setAuthState('ready');
        } catch (error) {
            if (error.status === 401) {
                clearAuthToken();
                setUser(null);
                setAuthState('signedOut');
            } else {
                setStartupError(error.message);
                setAuthState('error');
            }
        }
    }

    function handleSignOut() {
        clearAuthToken();
        setUser(null);
        setSkills([]);
        setGoals([]);
        setStartupError('');
        setAuthState('signedOut');
    }

    async function addSkill(skill) {
        const createdSkill = await createSkill(skill);
        setSkills((currentSkills) => [createdSkill, ...currentSkills]);
    }

    async function addGoal(title) {
        const createdGoal = await createGoal({ title });
        setGoals((currentGoals) => [createdGoal, ...currentGoals]);
    }

    async function toggleGoal(goal) {
        const updatedGoal = await updateGoal(goal._id, {
            completed: !goal.completed,
        });
        setGoals((currentGoals) =>
            currentGoals.map((currentGoal) =>
                currentGoal._id === updatedGoal._id ? updatedGoal : currentGoal
            )
        );
    }

    async function deleteGoal(goalId) {
        await removeGoal(goalId);
        setGoals((currentGoals) =>
            currentGoals.filter((goal) => goal._id !== goalId)
        );
    }

    if (authState === 'signedOut') {
        return <AuthScreen onAuthenticated={handleAuthenticated} />;
    }

    if (authState === 'loading') {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
                <p role="status">Loading your SkillTrack account...</p>
            </main>
        );
    }

    if (authState === 'error') {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
                <section className="max-w-lg rounded-2xl bg-white p-8 text-center text-slate-900 shadow-xl">
                    <h1 className="text-2xl font-bold">Unable to load your account</h1>
                    <p role="alert" className="mt-3 text-slate-600">{startupError}</p>
                    <div className="mt-6 flex justify-center gap-3">
                        <button
                            type="button"
                            onClick={retryLoading}
                            className="rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800"
                        >
                            Try again
                        </button>
                        <button
                            type="button"
                            onClick={handleSignOut}
                            className="rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100"
                        >
                            Sign out
                        </button>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <BrowserRouter>
            <div className="flex min-h-screen flex-col md:flex-row">
                <Sidebar user={user} onLogout={handleSignOut} />
                <div className="min-w-0 flex-1">
                    <Routes>
                        <Route
                            path="/"
                            element={<Dashboard skills={skills} goals={goals} />}
                        />
                        <Route
                            path="/skills"
                            element={<MySkill skills={skills} onAddSkill={addSkill} />}
                        />
                        <Route
                            path="/goals"
                            element={
                                <Goals
                                    goals={goals}
                                    onAddGoal={addGoal}
                                    onToggleGoal={toggleGoal}
                                    onDeleteGoal={deleteGoal}
                                />
                            }
                        />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
