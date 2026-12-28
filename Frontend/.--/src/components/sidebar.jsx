import { NavLink } from 'react-router-dom';
import { FaBook, FaBullseye, FaGraduationCap, FaHome } from 'react-icons/fa';

const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 transition ${
        isActive
            ? 'bg-purple-700 text-white'
            : 'text-slate-300 hover:bg-purple-600 hover:text-white'
    }`;

function Sidebar() {
    return (
        <aside className="flex w-full shrink-0 flex-col bg-slate-950 p-4 text-white md:h-screen md:w-64 md:p-6">
            <h1 className="mb-4 text-2xl font-bold md:mb-10">SkillTrack</h1>
            <nav aria-label="Main navigation" className="flex flex-wrap gap-2 md:flex-col md:gap-4">
                <NavLink to="/" end className={linkClass}>
                    <FaHome aria-hidden="true" />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/skills" className={linkClass}>
                    <FaBook aria-hidden="true" />
                    <span>My Skills</span>
                </NavLink>
                <NavLink to="/goals" className={linkClass}>
                    <FaBullseye aria-hidden="true" />
                    <span>Learning Goals</span>
                </NavLink>
            </nav>
            <div className="mt-auto hidden pt-10 text-center md:block">
                <FaGraduationCap className="mx-auto text-4xl text-purple-400" />
                <p className="mt-2 text-sm text-slate-400">
                    Track skills and learning goals.
                </p>
            </div>
        </aside>
    );
}

export default Sidebar;
