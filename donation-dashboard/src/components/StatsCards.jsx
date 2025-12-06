import React from 'react';

const StatsCards = ({ stats }) => {
    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Total Donations */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm flex items-center gap-6 transition-colors duration-300">
                <div className="w-[60px] h-[60px] rounded-xl flex items-center justify-center text-2xl bg-green-100 text-success">
                    <i className="fas fa-dollar-sign"></i>
                </div>
                <div>
                    <h3 className="text-sm text-gray-400 dark:text-gray-500 font-medium mb-1">Total Donations</h3>
                    <p className="text-3xl font-bold text-primary dark:text-white">${stats.totalAmount.toLocaleString()}</p>
                </div>
            </div>

            {/* Total Donors */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm flex items-center gap-6 transition-colors duration-300">
                <div className="w-[60px] h-[60px] rounded-xl flex items-center justify-center text-2xl bg-blue-100 text-accent">
                    <i className="fas fa-user-friends"></i>
                </div>
                <div>
                    <h3 className="text-sm text-gray-400 dark:text-gray-500 font-medium mb-1">Total Donors</h3>
                    <p className="text-3xl font-bold text-primary dark:text-white">{stats.uniqueDonors}</p>
                </div>
            </div>

            {/* Avg Donation */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm flex items-center gap-6 transition-colors duration-300">
                <div className="w-[60px] h-[60px] rounded-xl flex items-center justify-center text-2xl bg-orange-100 text-warning">
                    <i className="fas fa-chart-pie"></i>
                </div>
                <div>
                    <h3 className="text-sm text-gray-400 dark:text-gray-500 font-medium mb-1">Avg. Donation</h3>
                    <p className="text-3xl font-bold text-primary dark:text-white">${stats.avgDonation}</p>
                </div>
            </div>
        </section>
    );
};

export default StatsCards;
