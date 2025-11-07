from flask import Flask, jsonify, render_template
import random
import requests

# Initialize the Flask app
app = Flask(__name__)

# --- Mock Data Simulation ---
live_data = {
    "total_pnl": 1450.75,
    "total_trades": 85,
    "win_rate": 62.5,
    "current_price": 0.0,
    "log_messages": [
        {"time": "14:02:11", "decision": "HOLD", "reason": "Insufficient confidence"}
    ]
}

# --- FUNCTION TO GET LIVE PRICE ---
def get_live_binance_price():
    """
    Calls the public Binance API to get the latest price for SUI/USDT.
    """
    symbol = "SUIUSDT"
    url = f"https://api.binance.com/api/v3/klines?symbol={symbol}&interval=1m&limit=1"
    
    try:
        response = requests.get(url)
        response.raise_for_status()
        
        kline_data = response.json()[0]
        price_str = kline_data[4]
        return float(price_str)
        
    except Exception as e:
        print(f"Error fetching from Binance API: {e}")
        return live_data["current_price"]


# --- Backend Routes ---

@app.route("/")
def dashboard():
    """Serves the main HTML page."""
    return render_template("index.html")


@app.route("/api/live_data")
def get_live_data():
    """This is the API endpoint the frontend will call for updates."""
    
    # Update the price with the real data
    live_data["current_price"] = get_live_binance_price()
    
    # --- We still simulate the rest (PnL, logs) for the demo ---
    live_data["total_pnl"] += random.uniform(-1.5, 2.0)
    
    if random.random() < 0.1: # 10% chance of a new log
        live_data["total_trades"] += 1
        new_log = {
            "time": "14:03:05",
            "decision": random.choice(["BUY", "SELL", "HOLD"]),
            "reason": "Signal strength > 3"
        }
        live_data["log_messages"].insert(0, new_log)
        live_data["log_messages"] = live_data["log_messages"][:5]
        
    return jsonify(live_data)


@app.route("/api/analysis")
def get_analysis():
    """API endpoint for the chart analysis bot."""
    # This is still mock data
    return jsonify({
        "recommendation": "HOLD",
        "confidence": "Medium",
        "analysis": "Market sentiment is neutral.",
        "observations": [
            "RSI is neutral at 52.50.",
            "MACD is slightly negative.",
            "EMA 9 is slightly above EMA 21."
        ]
    })
    
# --- Run the server ---
if __name__ == "__main__":
    # Runs the web server on http://127.0.0.1:5000/
    app.run(debug=True, port=5000)