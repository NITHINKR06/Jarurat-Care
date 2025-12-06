import React, { useState } from 'react';

const Navbar = ({ darkMode, toggleDarkMode }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed w-full top-0 z-50 bg-white/85 backdrop-blur-md border-b border-white/30 dark:bg-gray-900/85 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-[1200px] mx-auto px-8">
                <nav className="flex justify-between items-center h-20">
                    <a href="#" className="flex items-center gap-2 text-2xl font-bold text-primary no-underline hover:text-primary">
                        <i className="fas fa-ribbon"></i>
                        <span className="text-darkText dark:text-white">Hope</span>
                        <span className="text-secondary">Connect</span>
                    </a>

                    {/* Desktop Menu */}
                    <ul className="hidden md:flex gap-8 list-none">
                        <li><a href="#home" className="text-darkText font-medium hover:text-accent dark:text-gray-200 transition-colors">Home</a></li>
                        <li><a href="#about" className="text-darkText font-medium hover:text-accent dark:text-gray-200 transition-colors">About</a></li>
                        <li><a href="#quotes" className="text-darkText font-medium hover:text-accent dark:text-gray-200 transition-colors">Inspiration</a></li>
                        <li><a href="#contact" className="text-darkText font-medium hover:text-accent dark:text-gray-200 transition-colors">Contact</a></li>
                        <li>
                            <button
                                onClick={toggleDarkMode}
                                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                aria-label="Toggle Dark Mode"
                            >
                                {darkMode ? <i className="fas fa-sun text-yellow-400"></i> : <i className="fas fa-moon text-gray-600"></i>}
                            </button>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-2xl text-darkText dark:text-white"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                    </button>
                </nav>

                {/* Mobile Menu Dropdown */}
                {isMenuOpen && (
                    <div className="md:hidden pb-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md absolute w-full left-0 border-b border-gray-100 dark:border-gray-800 animate-slideDown">
                        <ul className="flex flex-col gap-4 p-4 text-center list-none">
                            <li><a href="#home" className="block text-darkText dark:text-gray-200 hover:text-accent" onClick={() => setIsMenuOpen(false)}>Home</a></li>
                            <li><a href="#about" className="block text-darkText dark:text-gray-200 hover:text-accent" onClick={() => setIsMenuOpen(false)}>About</a></li>
                            <li><a href="#quotes" className="block text-darkText dark:text-gray-200 hover:text-accent" onClick={() => setIsMenuOpen(false)}>Inspiration</a></li>
                            <li><a href="#contact" className="block text-darkText dark:text-gray-200 hover:text-accent" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
                            <li>
                                <button
                                    onClick={() => { toggleDarkMode(); setIsMenuOpen(false); }}
                                    className="flex items-center justify-center gap-2 mx-auto text-darkText dark:text-gray-200"
                                >
                                    {darkMode ? <><i className="fas fa-sun text-yellow-400"></i> Light Mode</> : <><i className="fas fa-moon"></i> Dark Mode</>}
                                </button>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;
