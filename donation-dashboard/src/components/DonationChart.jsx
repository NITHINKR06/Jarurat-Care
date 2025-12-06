import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const DonationChart = ({ data, darkMode }) => {
    const chartData = {
        labels: data.labels,
        datasets: [
            {
                label: 'Donation Amount ($)',
                data: data.values,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: darkMode ? '#1f2937' : '#fff',
                pointBorderColor: '#3498db',
                pointRadius: 4,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                callbacks: {
                    label: (context) => ` $${context.parsed.y}`,
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    borderDash: [5, 5],
                    color: darkMode ? '#374151' : '#e5e7eb',
                },
                ticks: { color: darkMode ? '#9ca3af' : '#6b7280' }
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: { color: darkMode ? '#9ca3af' : '#6b7280' }
            },
        },
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm transition-colors duration-300">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-primary dark:text-white">Donation Trends (Last 7 Days)</h3>
            </div>
            <div className="h-[300px]">
                <Line data={chartData} options={options} />
            </div>
        </div>
    );
};

export default DonationChart;
