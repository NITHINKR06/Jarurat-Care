import React from 'react';

const Header = ({ toggleSidebar, toggleDarkMode, darkMode }) => {
    return (
        <header className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 md:px-8 rounded-xl shadow-sm mb-8 transition-colors duration-300">
            <div className="flex items-center gap-4">
                <button className="md:hidden text-primary dark:text-white text-xl" onClick={toggleSidebar}>
                    <i className="fas fa-bars"></i>
                </button>
                <h2 className="text-xl font-bold text-primary dark:text-white hidden sm:block">Overview</h2>
            </div>

            <div className="flex items-center gap-6">
                <button
                    onClick={toggleDarkMode}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-yellow-400 transition-colors"
                >
                    {darkMode ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
                </button>

                <div className="flex items-center gap-4">
                    <span className="text-gray-600 dark:text-gray-300 font-medium hidden sm:block">Welcome, Admin</span>
                    <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold">
                        A
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
