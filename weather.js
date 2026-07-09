const apiKey = "80cb4b0a7eb061f5dcb8cbe6f853537b";

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found!");
            document.getElementById("weatherResult").style.display = "none";
            return;
        }

        document.getElementById("weatherResult").style.display = "block";

        document.getElementById("cityName").innerHTML =
            "📍 " + data.name + ", " + data.sys.country;

        document.getElementById("temperature").innerHTML =
            "🌡️ Temperature: " + data.main.temp + " °C";

        document.getElementById("description").innerHTML =
            "☁️ Weather: " + data.weather[0].description;

        document.getElementById("humidity").innerHTML =
            "💧 Humidity: " + data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
            "💨 Wind Speed: " + data.wind.speed + " m/s";

    }
    catch (error) {

        alert("Something went wrong. Please try again.");

    }
}