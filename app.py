from flask import Flask, render_template

app = Flask(__name__)

# ---------------------------
# MAIN DASHBOARD
# ---------------------------
@app.route("/")
def dashboard():
    return render_template("dashboard.html")   # <-- FIXED

# ---------------------------
# METRIC PAGES
# ---------------------------
@app.route("/heart")
def heart_page():
    return render_template("heart.html")

@app.route("/pulse")
def pulse_page():
    return render_template("pulse.html")

@app.route("/sweat")
def sweat_page():
    return render_template("sweat.html")

@app.route("/temp")
def temp_page():
    return render_template("temp.html")

@app.route("/battery")
def battery_page():
    return render_template("battery.html")


if __name__ == "__main__":
    app.run(debug=True)