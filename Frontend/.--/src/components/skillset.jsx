function Skillset({ name, category, progress }) {
    return (
        <div className="rounded-lg bg-gradient-to-r from-purple-900 via-indigo-950 to-violet-950 p-4 text-white shadow-sm">
            <h3 className="text-xl font-bold">{name}</h3>
            <div className="mt-1 flex items-center justify-between text-sm text-violet-200">
                <p>{category}</p>
                <p>{progress}%</p>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5 mt-2">
                <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
}

export default Skillset;