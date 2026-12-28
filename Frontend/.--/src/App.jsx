import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Sidebar from './components/sidebar.jsx';
import Dashboard from './pages/dashboard.jsx';
import MySkill from './pages/myskill.jsx';
import Goals from './pages/goals.jsx';

function App() {
    const [skills, setSkills] = useState([]);
    const [goals, setGoals] = useState([]);

    return (
        <BrowserRouter>
            <div className="flex min-h-screen flex-col md:flex-row">
                <Sidebar />
                <main className="min-w-0 flex-1">
                    <Routes>
                        <Route
                            path="/"
                            element={<Dashboard skills={skills} goals={goals} />}
                        />
                        <Route
                            path="/skills"
                            element={<MySkill skills={skills} setSkills={setSkills} />}
                        />
                        <Route
                            path="/goals"
                            element={<Goals goals={goals} setGoals={setGoals} />}
                        />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
