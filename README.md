#AI Trading Bot Dashboard#

This is a full-stack web application that simulates the "AI Driven Cryptocurrency Future Trading Algorithm Bot" from the project guide.

It features a Python (Flask) backend that serves a dynamic frontend built with HTML, CSS, and JavaScript. The dashboard is protected by a PIN and displays live-updating data, including a real-time price feed from the Binance API, a live-updating chart, simulated PnL, and mock trade logs.

Features

PIN-Protected Login: The dashboard is hidden until the correct 6-digit PIN (131129) is entered.

Live Data Dashboard: KPIs (Total PnL, Trades, etc.) and logs update every 2 seconds.

Real-Time Binance API Integration: The backend calls the public Binance API to get the real price of SUI/USDT.

Live-Updating Chart: Uses Chart.js to plot the live price feed, creating a scrolling, real-time chart.

Mock Trade Logs: The backend simulates the RL Bot making "BUY", "SELL", or "HOLD" decisions.

Full-Stack Architecture: A clear separation between the Python backend (data, logic) and the JavaScript frontend (presentation).

Tech Stack

Backend:

Python 3

Flask: A lightweight web server to run the backend and serve the HTML.

Requests: A library to call the external Binance API.

Frontend:

HTML: For the structure of the page.

CSS: For all the styling.

JavaScript: For interactivity (PIN lock, fetching data from the backend, updating the UI).

Charting:

Chart.js: A JavaScript library for drawing the live chart.

API:

Binance Public API: Used to get live candlestick data.

Project Structure

The project uses a standard Flask folder structure to work correctly.

trading_bot/
├── backend_server.py    # The main Python Flask server
├── README.md            # This file
├── static/
│   ├── script.js        # Frontend logic, API calls, chart updates
│   └── style.css        # All dashboard styling
└── templates/
    └── index.html       # The main HTML structure


How to Run This Project

Prerequisites: Make sure you have Python (version 3.7 or newer) installed on your computer.

Create Project Files: Create all the files and folders as shown in the "Project Structure" section above.

Install Dependencies: Open your Command Prompt (cmd) and install the required Python libraries. Use py -m pip if pip is not recognized.

py -m pip install Flask requests


Run the Backend Server: In the same Command Prompt, navigate to your project folder.

# (Assuming your folder is on your Desktop)
cd Desktop\trading_bot


Then, run the server:

py backend_server.py


View the Dashboard: You will see text in your terminal, including a line like: * Running on http://127.0.0.1:5000/.
Open your web browser (Chrome, Firefox, etc.) and go to this address:
http://127.0.0.1:5000/

Login: Enter the 6-digit PIN: 131129

Disclaimer

This is a simulation and a learning project. It is not a real trading bot. The PnL, win rate, and trade logs are randomly generated for demonstration purposes. Only the price feed and chart data are real.
