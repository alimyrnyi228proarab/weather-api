
const API_KEY = "ef38b96a6a94c044fb211fda38385635";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

async function getWeather(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=ru`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            console.log("Ошибка:", data.message);
            return;
        }

        document.getElementById("city").textContent = "📍 " + data.name;
        document.getElementById("temperature").textContent =
            Math.round(data.main.temp) + "°C";

        document.getElementById("description").textContent =
            data.weather[0].description;

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        document.getElementById("date").textContent =
            new Date().toLocaleDateString("ru-RU", {
                weekday: "long",
                day: "numeric",
                month: "long"
            });

    } catch (error) {
        console.log("Ошибка загрузки:", error);
    }
}

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city) {
        getWeather(city);
    }
});

cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getWeather(cityInput.value.trim());
    }
});

getWeather("Bishkek");
