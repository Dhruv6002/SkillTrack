import { useState } from 'react';
import { loginAccount, registerAccount } from '../api.js';

function AuthScreen({ onAuthenticated }) {
    const [mode, setMode] = useState('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const isRegistering = mode === 'register';

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const response = isRegistering
                ? await registerAccount({ name, email, password })
                : await loginAccount({ email, password });
            await onAuthenticated(response);
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    function changeMode(nextMode) {
        setMode(nextMode);
        setError('');
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-950 px-4 py-12">
            <section className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
                <header className="mb-6 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">
                        SkillTrack
                    </p>
                    <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
                        {isRegistering ? 'Create your account' : 'Welcome back'}
                    </h1>
                    <p className="mt-2 text-slate-600">
                        Track your skills and keep learning goals moving.
                    </p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {isRegistering && (
                        <div>
                            <label htmlFor="auth-name" className="mb-1 block text-sm font-medium text-slate-700">
                                Name
                            </label>
                            <input
                                id="auth-name"
                                type="text"
                                autoComplete="name"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                maxLength={80}
                                required
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                            />
                        </div>
                    )}
                    <div>
                        <label htmlFor="auth-email" className="mb-1 block text-sm font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            id="auth-email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            maxLength={254}
                            required
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                        />
                    </div>
                    <div>
                        <label htmlFor="auth-password" className="mb-1 block text-sm font-medium text-slate-700">
                            Password
                        </label>
                        <input
                            id="auth-password"
                            type="password"
                            autoComplete={isRegistering ? 'new-password' : 'current-password'}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            minLength={isRegistering ? 8 : undefined}
                            maxLength={72}
                            required
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                        />
                        {isRegistering && (
                            <p className="mt-1 text-xs text-slate-500">
                                Use at least 8 characters.
                            </p>
                        )}
                    </div>

                    {error && (
                        <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-xl bg-violet-700 px-6 py-3 font-semibold text-white transition hover:bg-violet-800 focus:outline-none focus:ring-4 focus:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting
                            ? 'Please wait...'
                            : isRegistering
                                ? 'Create account'
                                : 'Sign in'}
                    </button>
                </form>

                <p className="mt-5 text-center text-sm text-slate-600">
                    {isRegistering ? 'Already have an account?' : 'New to SkillTrack?'}{' '}
                    <button
                        type="button"
                        onClick={() => changeMode(isRegistering ? 'login' : 'register')}
                        className="font-semibold text-violet-700 hover:text-violet-900"
                    >
                        {isRegistering ? 'Sign in' : 'Create an account'}
                    </button>
                </p>
            </section>
        </main>
    );
}

export default AuthScreen;
