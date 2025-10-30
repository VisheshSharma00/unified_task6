const apiKey = "9ed2e2dca96f254965d655176aa51088"; // OpenWeatherMap API key
const rainContainer = document.querySelector(".rain-container");

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherResult = document.getElementById("weatherResult");

  if (city === "") {
    showMessage("⚠ Please enter a city name.", "error");
    return;
  }

  // ✅ Fixed: use template literal for HTML
  weatherResult.innerHTML = `<div class="loader"></div>`;

  try {
    // ✅ Fixed: quotes around URL + template literal
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) throw new Error("❌ City not found. Try again!");

    const data = await response.json();
    const weatherType = data.weather[0].main.toLowerCase();
    const emoji = getWeatherEmoji(weatherType);

    // ✅ Fixed: template literals for HTML output
    weatherResult.innerHTML = `
      <div class="fade-in">
        <h2>${emoji} ${data.name}, ${data.sys.country}</h2>
        <p>🌡 <strong>${data.main.temp}°C</strong></p>
        <p>Feels Like: ${data.main.feels_like}°C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬 Wind: ${data.wind.speed} m/s</p>
        <p>🌤 Condition: ${data.weather[0].description}</p>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon">
      </div>
    `;

    changeBackground(weatherType);
    handleRainEffect(weatherType);

  } catch (error) {
    showMessage(error.message, "error");
  }
}

/* 🌈 Background changer */
function changeBackground(weatherType) {
  const body = document.body;
  body.className = "";

  if (weatherType.includes("clear")) body.classList.add("clear");
  else if (weatherType.includes("cloud")) body.classList.add("clouds");
  else if (weatherType.includes("rain")) body.classList.add("rain");
  else if (weatherType.includes("snow")) body.classList.add("snow");
  else if (weatherType.includes("thunderstorm")) body.classList.add("thunderstorm");
  else body.classList.add("default");
}

/* ☁ Weather Emoji */
function getWeatherEmoji(type) {
  if (type.includes("clear")) return "☀";
  if (type.includes("cloud")) return "☁";
  if (type.includes("rain")) return "🌧";
  if (type.includes("snow")) return "❄";
  if (type.includes("thunderstorm")) return "⚡";
  return "🌍";
}

/* 💬 Message display */
function showMessage(message, type) {
  const weatherResult = document.getElementById("weatherResult");
  // ✅ Fixed: wrap in template literal
  weatherResult.innerHTML = `<p class="fade-in ${type}">${message}</p>`;
}

/* 🌧 Realistic Rain Effect */
function handleRainEffect(weatherType) {
  rainContainer.innerHTML = ""; // clear old drops

  if (weatherType.includes("rain")) {
    for (let i = 0; i < 100; i++) {
      const drop = document.createElement("div");
      drop.classList.add("drop");

      // ✅ Fixed: use template literals for style values
      drop.style.left = `${Math.random() * 100}vw`;
      drop.style.height = `${10 + Math.random() * 20}px`;
      drop.style.animationDuration = `${0.5 + Math.random()}s`;

      rainContainer.appendChild(drop);

      // Remove drop after animation
      setTimeout(() => drop.remove(), 2000);
    }

    // Keep generating new drops
    setTimeout(() => {
      if (document.body.classList.contains("rain")) {
        handleRainEffect("rain");
      }
    }, 800);
  }
}
