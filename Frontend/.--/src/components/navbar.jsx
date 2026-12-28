import {FaUserCircle} from 'react-icons/fa'
function Navbar() {
    return(
        <div className="h-20 bg-gradient-to-r from-purple-900 via-indigo-950 to-violet-950 flex items-center justify-between px-6">
           <div>
            <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
            <p className="text-gray-500 text-lg">Track your learning journey and achieve your goals with SkillTrack.</p>
            </div>
            <div className="flex items-center space-x-4">
                <FaUserCircle className="text-4xl text-purple-600" />
                <span className="text-white font-semibold">Student</span>
            </div>
        </div>
    );
}
export default Navbar;