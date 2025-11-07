// This code runs in the user's browser after the page loads

// Global variable to hold our chart object
let livePriceChart;

// --- 1. CHART INITIALIZATION FUNCTION ---
function initChart() {
    const ctx = document.getElementById('liveChart').getContext('2d');
    
    // Create a gradient for the chart background
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(54, 162, 235, 0.5)');
    gradient.addColorStop(1, 'rgba(54, 162, 235, 0)');

    // Create a starting dataset of 50 null points
    // This makes the chart "scroll" in from the right
    const initialData = Array(50).fill(null);
    const initialLabels = Array(50).fill('');

    livePriceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: initialLabels,
            datasets: [{
                label: 'SUI/USDT Price',
                data: initialData,
                borderColor: 'rgb(54, 162, 235)',
                backgroundColor: gradient,
                borderWidth: 2,
                fill: true,
                tension: 0.1 // Makes the line slightly curved
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            elements: {
                point: {
                    radius: 0 // Hide the dots on the line
                }
            },
            plugins: {
                legend: {
                    display: false // Hide the legend
                }
            },
            scales: {
                x: {
                    display: false // Hide the X-axis labels
                },
                y: {
                    // This makes the Y-axis (price) update automatically
                    ticks: {
                        callback: function(value, index, values) {
                            return '$' + value.toFixed(4); // Format as $0.0000
                        }
                    }
                }
            }
        }
    });
}


// Wait for the entire page to be ready
document.addEventListener("DOMContentLoaded", function() {

    // --- 2. PIN LOCK LOGIC ---
    const pinOverlay = document.getElementById('pin-overlay');
    const dashboard = document.getElementById('dashboard');
    const pinInput = document.getElementById('pin-input');
    const pinSubmit = document.getElementById('pin-submit');
    const pinError = document.getElementById('pin-error');

    pinSubmit.addEventListener('click', function() {
        if (pinInput.value === '131129') {
            // Correct PIN
            pinOverlay.classList.add('hidden'); // Hide the overlay
            dashboard.classList.remove('hidden'); // Show the dashboard
            
            // Start the live dashboard updates
            startDashboardUpdates();
            
        } else {
            // Incorrect PIN
            pinError.textContent = 'Invalid PIN. Try again.';
            pinInput.value = '';
        }
    });


    // --- 3. DASHBOARD UPDATE LOGIC ---
    function startDashboardUpdates() {
        // NEW: Initialize the chart
        initChart();
        
        // Fetch the initial analysis data
        fetchAnalysisData();
        
        // Fetch the live data right away
        fetchLiveData();
        
        // Then, set an interval to fetch live data every 2 seconds
        setInterval(fetchLiveData, 2000); // 2000ms = 2 seconds
    }

    // Function to get live data from our Python backend
    async function fetchLiveData() {
        try {
            const response = await fetch('/api/live_data');
            const data = await response.json();

            // Update all the KPI boxes
            document.getElementById('val-pnl').textContent = `$${data.total_pnl.toFixed(2)}`;
            document.getElementById('val-winrate').textContent = `${data.win_rate.toFixed(1)}%`;
            document.getElementById('val-trades').textContent = data.total_trades;
            document.getElementById('val-price').textContent = `$${data.current_price.toFixed(4)}`;

            // --- NEW: Update the live chart ---
            if (livePriceChart) {
                // Add the new price to the chart's data
                livePriceChart.data.datasets[0].data.push(data.current_price);
                // Remove the oldest data point to make it scroll
                livePriceChart.data.datasets[0].data.shift();
                // Redraw the chart
                livePriceChart.update('none'); // 'none' for no animation
            }

            // Update the log table
            const logTableBody = document.getElementById('log-table-body');
            logTableBody.innerHTML = ''; // Clear the old logs
            
            data.log_messages.forEach(log => {
                const row = `<tr>
                    <td>${log.time}</td>
                    <td>${log.decision}</td>
                    <td>${log.reason}</td>
                </tr>`;
                logTableBody.innerHTML += row; // Add the new row
            });

        } catch (error) {
            console.error("Error fetching live data:", error);
            document.getElementById('val-status').textContent = "🔴 DISCONNECTED";
        }
    }

    // Function to get the analysis data (only needs to run once)
    async function fetchAnalysisData() {
        try {
            const response = await fetch('/api/analysis');
            const data = await response.json();

            document.getElementById('val-rec').textContent = data.recommendation;
            document.getElementById('val-conf').textContent = data.confidence;
            
            const obsList = document.getElementById('val-obs');
            obsList.innerHTML = ''; // Clear "Loading..."
            data.observations.forEach(obs => {
                obsList.innerHTML += `<li>${obs}</li>`;
            });

        } catch (error) {
            console.error("Error fetching analysis data:", error);
        }
    }

});