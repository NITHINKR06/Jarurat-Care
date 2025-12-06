import React from 'react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={toggleSidebar}
            ></div>

            <aside className={`fixed top-0 left-0 h-full w-[250px] bg-primary text-white p-6 z-50 transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <a href="#" className="flex items-center gap-2 text-2xl font-bold mb-8 no-underline text-white">
                    <i className="fas fa-hand-holding-heart"></i>
                    <span>Give<span className="text-accent">Track</span></span>
                </a>

                <ul className="list-none md:mt-10">
                    <li className="mb-2">
                        <a href="#" className="flex items-center gap-4 p-3 rounded-lg bg-secondary text-white transition-colors">
                            <i className="fas fa-chart-line w-6 text-center"></i> <span>Dashboard</span>
                        </a>
                    </li>
                    <li className="mb-2">
                        <a href="#" className="flex items-center gap-4 p-3 rounded-lg text-gray-400 hover:bg-secondary hover:text-white transition-colors">
                            <i className="fas fa-users w-6 text-center"></i> <span>Donors</span>
                        </a>
                    </li>
                    <li className="mb-2">
                        <a href="#" className="flex items-center gap-4 p-3 rounded-lg text-gray-400 hover:bg-secondary hover:text-white transition-colors">
                            <i className="fas fa-bullhorn w-6 text-center"></i> <span>Campaigns</span>
                        </a>
                    </li>
                    <li className="mb-2">
                        <a href="#" className="flex items-center gap-4 p-3 rounded-lg text-gray-400 hover:bg-secondary hover:text-white transition-colors">
                            <i className="fas fa-file-invoice-dollar w-6 text-center"></i> <span>Reports</span>
                        </a>
                    </li>
                    <li className="mb-2">
                        <a href="#" className="flex items-center gap-4 p-3 rounded-lg text-gray-400 hover:bg-secondary hover:text-white transition-colors">
                            <i className="fas fa-cog w-6 text-center"></i> <span>Settings</span>
                        </a>
                    </li>
                </ul>
            </aside>
        </>
    );
};

export default Sidebar;
