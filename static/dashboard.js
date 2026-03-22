// ---------------------------
// DASHBOARD INITIALIZATION
// ---------------------------

window.addEventListener("load", () => {
    hideLoader();
    initCharts();
    initGauges();
    initMiniMap();
    initThemeToggle();
    initSidebar();
    loadApiKey();
    startUpdating();
});

// ---------------------------
// LOADER
// ---------------------------

function hideLoader() {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
}

// ---------------------------
// CHARTS
// ---------------------------

let heartChart, pulseChart, tempChart;

function initCharts() {
    const heartCtx = document.getElementById("heartChart");
    const pulseCtx = document.getElementById("pulseChart");
    const tempCtx = document.getElementById("tempChart");

    if (!heartCtx || !pulseCtx || !tempCtx) return;

    heartChart = new Chart(heartCtx, {
        type: "line",
        data: { labels: [], datasets: [{ label: "Heart Rate", data: [], borderColor: "#ff4d4d" }] },
        options: { animation: false }
    });

    pulseChart = new Chart(pulseCtx, {
        type: "line",
        data: { labels: [], datasets: [{ label: "Pulse", data: [], borderColor: "#4d79ff" }] },
        options: { animation: false }
    });

    tempChart = new Chart(tempCtx, {
        type: "line",
        data: { labels: [], datasets: [{ label: "Temperature", data: [], borderColor: "#ffa64d" }] },
        options: { animation: false }
    });
}

// ---------------------------
// GAUGES
// ---------------------------

let sweatGauge, batteryGauge;

function initGauges() {
    const sweatCtx = document.getElementById("sweatGauge");
    const batteryCtx = document.getElementById("batteryGauge");

    if (!sweatCtx || !batteryCtx) return;

    sweatGauge = new Chart(sweatCtx, {
        type: "doughnut",
        data: { labels: ["Sweat"], datasets: [{ data: [0, 100], backgroundColor: ["#00e6ac", "#333"] }] },
        options: { cutout: "70%" }
    });

    batteryGauge = new Chart(batteryCtx, {
        type: "doughnut",
        data: { labels: ["Battery"], datasets: [{ data: [0, 100], backgroundColor: ["#ffff4d", "#333"] }] },
        options: { cutout: "70%" }
    });
}

// ---------------------------
// LIVE UPDATES
// ---------------------------

function startUpdating() {
    setInterval(() => {
        updateMetric(heartChart, "heartValue", 60, 120);
        updateMetric(pulseChart, "pulseValue", 60, 120);
        updateMetric(tempChart, "tempValue", 35, 40);
        updateGauge(sweatGauge, "sweatValue");
        updateGauge(batteryGauge, "batteryValue");
    }, 2000);
}

function updateMetric(chart, valueId, min, max) {
    if (!chart) return;
    const value = Math.floor(Math.random() * (max - min) + min);
    document.getElementById(valueId).innerText = value;
    chart.data.labels.push("");
    chart.data.datasets[0].data.push(value);
    if (chart.data.labels.length > 20) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
    }
    chart.update();
}

function updateGauge(gauge, valueId) {
    if (!gauge) return;
    const value = Math.floor(Math.random() * 100);
    document.getElementById(valueId).innerText = value;
    gauge.data.datasets[0].data[0] = value;
    gauge.data.datasets[0].data[1] = 100 - value;
    gauge.update();
}

// ---------------------------
// MINI MAP
// ---------------------------

let map;

function initMiniMap() {
    const mapDiv = document.getElementById("miniMap");
    if (!mapDiv) return;

    map = L.map("miniMap").setView([51.5074, -0.1278], 13); // Default London

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

    document.getElementById("miniMapToggle").onclick = () => {
        document.getElementById("miniMapWrapper").classList.toggle("collapsed");
        map.invalidateSize();
    };
}

// ---------------------------
// SIDEBAR
// ---------------------------

function initSidebar() {
    const toggle = document.getElementById("sidebarToggle");
    const sidebar = document.getElementById("sidebar");
    if (!toggle || !sidebar) return;
    toggle.onclick = () => sidebar.classList.toggle("collapsed");
}

// ---------------------------
// THEME TOGGLE
// ---------------------------

function initThemeToggle() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.onclick = () => document.body.classList.toggle("theme-dark");
}

// ---------------------------
// API KEY
// ---------------------------

function saveApiKey() {
    const key = document.getElementById("apiKeyInput").value;
    localStorage.setItem("grok_api_key", key);
    document.getElementById("settingsMessage").innerText = "Saved!";
}

function deleteApiKey() {
    localStorage.removeItem("grok_api_key");
    document.getElementById("settingsMessage").innerText = "Deleted!";
}

function loadApiKey() {
    const key = localStorage.getItem("grok_api_key");
    if (key) document.getElementById("apiKeyInput").value = key;
}