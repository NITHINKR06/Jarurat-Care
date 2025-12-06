import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import StatsCards from './StatsCards';
import DonationChart from './DonationChart';
import RecentTransactions from './RecentTransactions';

const Dashboard = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [stats, setStats] = useState({ totalAmount: 0, uniqueDonors: 0, avgDonation: 0 });
    const [chartData, setChartData] = useState({ labels: [], values: [] });
    const [recentDonations, setRecentDonations] = useState([]);

    // Generate Data & Calculate Stats
    useEffect(() => {
        // Dummy Data Generation (Mocking Backend)
        const generateDonations = (count) => {
            const donations = [];
            const names = ['John Doe', 'Jane Smith', 'Michael Brown', 'Sarah Wilson', 'David Lee', 'Emma Miller', 'James Taylor', 'Olivia Anderson'];
            const campaigns = ['Medical Fund', 'Education Support', 'Disaster Relief', 'Food Drive'];
            const now = new Date();

            for (let i = 0; i < count; i++) {
                const daysAgo = Math.floor(Math.random() * 8); // Last 7 days
                const date = new Date(now);
                date.setDate(date.getDate() - daysAgo);

                donations.push({
                    id: `DON-${1000 + i}`,
                    name: names[Math.floor(Math.random() * names.length)],
                    amount: Math.floor(Math.random() * 450) + 50,
                    date: date,
                    campaign: campaigns[Math.floor(Math.random() * campaigns.length)],
                    status: 'Completed'
                });
            }
            return donations.sort((a, b) => b.date - a.date);
        };

        const data = generateDonations(50);
        setRecentDonations(data.slice(0, 6));

        // Calculate Stats
        const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);
        const uniqueDonors = new Set(data.map(item => item.name)).size;
        const avgDonation = Math.round(totalAmount / data.length);
        setStats({ totalAmount, uniqueDonors, avgDonation });

        // Prepare Chart Data
        const dailyTotals = {};
        const labels = [];
        const values = [];

        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            labels.push(dateStr);
            dailyTotals[dateStr] = 0;
        }

        data.forEach(item => {
            const dateStr = item.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            if (dailyTotals.hasOwnProperty(dateStr)) {
                dailyTotals[dateStr] += item.amount;
            }
        });

        labels.forEach(label => values.push(dailyTotals[label]));
        setChartData({ labels, values });

    }, []);

    // Theme Handling
    useEffect(() => {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            setDarkMode(true);
        }
    }, []);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <div className="min-h-screen bg-bgLight dark:bg-gray-900 transition-colors duration-300 flex">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

            <main className="flex-1 p-6 md:p-8 ml-0 md:ml-[250px] transition-all duration-300 w-full md:w-[calc(100%-250px)]">
                <Header
                    toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                    toggleDarkMode={() => setDarkMode(!darkMode)}
                    darkMode={darkMode}
                />

                <StatsCards stats={stats} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <DonationChart data={chartData} darkMode={darkMode} />
                    </div>
                    <div>
                        <RecentTransactions transactions={recentDonations} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
