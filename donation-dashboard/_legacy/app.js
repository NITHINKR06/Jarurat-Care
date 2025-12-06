document.addEventListener('DOMContentLoaded', () => {
    // Generate Dummy Data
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
                amount: Math.floor(Math.random() * 450) + 50, // 50 to 500
                date: date,
                campaign: campaigns[Math.floor(Math.random() * campaigns.length)],
                status: 'Completed'
            });
        }

        // Sort by date descending
        return donations.sort((a, b) => b.date - a.date);
    };

    const donationsData = generateDonations(50);

    // Core Logic: Stats Calculation
    const calculateStats = (data) => {
        const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);
        const uniqueDonors = new Set(data.map(item => item.name)).size;
        const avgDonation = Math.round(totalAmount / data.length);

        return { totalAmount, uniqueDonors, avgDonation };
    };

    const stats = calculateStats(donationsData);

    // Update UI Stats
    document.querySelector('.total-donations p').textContent = `$${stats.totalAmount.toLocaleString()}`;
    document.querySelector('.donors p').textContent = stats.uniqueDonors;
    document.querySelector('.avg-donation p').textContent = `$${stats.avgDonation}`;

    // Chart Logic: Group by Date
    const getChartData = (data) => {
        const dailyTotals = {};
        const labels = [];
        const values = [];

        // Initialize last 7 days with 0
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            labels.push(dateStr);
            dailyTotals[dateStr] = 0;
        }

        // Sum amounts
        data.forEach(item => {
            const dateStr = item.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            if (dailyTotals.hasOwnProperty(dateStr)) {
                dailyTotals[dateStr] += item.amount;
            }
        });

        // Push values in order
        labels.forEach(label => values.push(dailyTotals[label]));

        return { labels, values };
    };

    const chartData = getChartData(donationsData);

    // Render Chart using Chart.js
    const ctx = document.getElementById('donationChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: chartData.labels,
            datasets: [{
                label: 'Donation Amount ($)',
                data: chartData.values,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#3498db',
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return ` $${context.parsed.y}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        borderDash: [5, 5]
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Render Recent Transactions Table
    const tableBody = document.getElementById('donation-table-body');
    const recentDonations = donationsData.slice(0, 6); // Top 6 recent

    recentDonations.forEach(donation => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div style="font-weight: 500;">${donation.name}</div>
                <div style="font-size: 0.8rem; color: #7f8c8d;">${donation.campaign}</div>
            </td>
            <td>${donation.date.toLocaleDateString()}</td>
            <td class="amount">$${donation.amount}</td>
            <td><span class="status completed">${donation.status}</span></td>
        `;
        tableBody.appendChild(row);
    });
});
