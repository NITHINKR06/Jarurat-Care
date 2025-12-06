import React from 'react';

const RecentTransactions = ({ transactions }) => {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm transition-colors duration-300">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-primary dark:text-white">Recent Donations</h3>
                <a href="#" className="text-accent text-sm no-underline hover:underline">View All</a>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr>
                            <th className="text-left p-4 text-gray-500 dark:text-gray-400 text-sm font-normal border-b border-gray-100 dark:border-gray-700">Donor</th>
                            <th className="text-left p-4 text-gray-500 dark:text-gray-400 text-sm font-normal border-b border-gray-100 dark:border-gray-700">Date</th>
                            <th className="text-left p-4 text-gray-500 dark:text-gray-400 text-sm font-normal border-b border-gray-100 dark:border-gray-700">Amount</th>
                            <th className="text-left p-4 text-gray-500 dark:text-gray-400 text-sm font-normal border-b border-gray-100 dark:border-gray-700">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((donation, index) => (
                            <tr key={index} className="border-b border-gray-50 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                <td className="p-4">
                                    <div className="font-medium text-primary dark:text-white">{donation.name}</div>
                                    <div className="text-xs text-gray-400 dark:text-gray-500">{donation.campaign}</div>
                                </td>
                                <td className="p-4 text-primary dark:text-gray-300">
                                    {donation.date.toLocaleDateString()}
                                </td>
                                <td className="p-4 font-bold text-success">
                                    ${donation.amount}
                                </td>
                                <td className="p-4">
                                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-success">
                                        {donation.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RecentTransactions;
