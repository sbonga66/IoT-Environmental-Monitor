let temperature = 24;
let humidity = 40;
let airQuality = 20;
let lightLevel = 24;

let times = ["1", "2", "3", "4", "5"];
let temperatures = [22, 23, 23.5, 24, 24];

let chart = new Chart(
    document.getElementById("chart"),
    {
        type: "line",

        data: {
            labels: times,

            datasets: [{
                label: "Temperature (°C)",
                data: temperatures,
                borderWidth: 2
            }]
        },

        options: {
            responsive: true
        }
    }
);


function updateSensors() {

    temperature = Number(
        (22 + Math.random() * 5).toFixed(1)
    );

    humidity = Math.floor(
        35 + Math.random() * 20
    );

    airQuality = Math.floor(
        Math.random() * 100
    );

    lightLevel = Math.floor(
        20 + Math.random() * 60
    );


    document.getElementById("temperature").textContent =
        temperature;

    document.getElementById("humidity").textContent =
        humidity;

    document.getElementById("airQuality").textContent =
        airQuality;

    document.getElementById("lightLevel").textContent =
        lightLevel;


    times.push(
        new Date().toLocaleTimeString()
    );

    temperatures.push(temperature);


    if (times.length > 10) {
        times.shift();
        temperatures.shift();
    }


    chart.update();

    updateAlert();
    addHistory();
}


function updateAlert() {

    let alert = document.getElementById("alert");

    if (temperature > 26) {

        alert.textContent =
            "⚠️ Temperature is getting high.";

    } else if (airQuality > 70) {

        alert.textContent =
            "⚠️ Air quality needs attention.";

    } else {

        alert.textContent =
            "🟢 All sensors are working normally.";
    }
}


function addHistory() {

    let table = document.getElementById("history");

    let row = table.insertRow(0);

    row.insertCell(0).textContent =
        new Date().toLocaleTimeString();

    row.insertCell(1).textContent =
        temperature + " °C";

    row.insertCell(2).textContent =
        humidity + " %";

    row.insertCell(3).textContent =
        airQuality;

    row.insertCell(4).textContent =
        lightLevel + " %";


    if (table.rows.length > 5) {
        table.deleteRow(5);
    }
}


setInterval(updateSensors, 3000);