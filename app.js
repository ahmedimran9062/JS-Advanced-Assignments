const savedTheme = localStorage.getItem("theme") || "dark";
let savedUnit = localStorage.getItem("unit") || "C";
let weatherData = null;
const themeBtn = document.querySelector(".modeBtn");
const unitBtns = document.querySelectorAll(".unit");
const searchForm = document.querySelector(".searchBox");
const searchInput = document.querySelector("#search");
const searchBtn = document.querySelector(".searchBtn");
const heroCard = document.querySelector(".heroCard");
const metricGrid = document.querySelector(".metricGrid");
const daysCardList = document.querySelector(".daysCardList");
const footer = document.querySelector(".footer");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const themeBtnIcon = themeBtn.querySelector(".themeIcon");
  themeBtnIcon.dataset.lucide = theme === "dark" ? "sun" : "moon";
  lucide.createIcons();
}
unitBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    savedUnit = btn.dataset.unit;
    showActiveUnit();
    if (weatherData) {
      renderPage(weatherData);
    }
    localStorage.setItem("unit", savedUnit);
  });
});
function convertTemp(celsius) {
  const value = Number(celsius);
  if (savedUnit === "F") {
    return (value * 9) / 5 + 32;
  }
  return value;
}
function convertWind(windSpeed) {
  const value = Number(windSpeed);
  if (savedUnit === "F") {
    return value * 0.621;
  }
  return value;
}
function showActiveUnit() {
  unitBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.unit === savedUnit);
  });
}
function toggleTheme() {
  const currentTheme = document.documentElement.dataset.theme;
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  if (document.startViewTransition) {
    document.startViewTransition(() => applyTheme(newTheme));
  } else {
    applyTheme(newTheme);
  }
  localStorage.setItem("theme", newTheme);
}
themeBtn.addEventListener("click", toggleTheme);

async function getCity(cityName) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Search failed, try again`);
  }
  const city = await response.json();
  if (!city.results?.length) {
    throw new Error(`City not found, try again`);
  }
  return city.results[0];
}

async function getWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather unavailable, try again later`);
  }
  return response.json();
}

function weatherIcoDisc(code, isDay) {
  switch (code) {
    case 0:
      return { description: "Clear sky", icon: isDay ? "sun" : "moon" };
    case 1:
      return {
        description: "Mainly clear",
        icon: isDay ? "cloud-sun" : "cloud-moon",
      };
    case 2:
      return {
        description: "Partly cloudy",
        icon: isDay ? "cloud-sun" : "cloud-moon",
      };
    case 3:
      return { description: "Overcast", icon: "cloud" };
    case 45:
    case 48:
      return { description: "Foggy", icon: "cloud-fog" };
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return { description: "Drizzle", icon: "cloud-drizzle" };
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
      return { description: "Rainy", icon: "cloud-rain" };
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return { description: "Snowy", icon: "cloud-snow" };
    case 80:
    case 81:
    case 82:
      return {
        description: "Rain showers",
        icon: isDay ? "cloud-sun-rain" : "cloud-moon-rain",
      };
    case 95:
    case 96:
    case 99:
      return { description: "Thunderstorm", icon: "cloud-lightning" };
    default:
      return {
        description: "Weather conditions",
        icon: isDay ? "cloud-sun" : "cloud-moon",
      };
  }
}

function formattedData(city, weather) {
  const description = weatherIcoDisc(
    weather.current.weather_code,
    weather.current.is_day,
  ).description;
  const icon = weatherIcoDisc(
    weather.current.weather_code,
    weather.current.is_day,
  ).icon;
  return {
    city: city.name,
    region: city.admin1,
    country: city.country,
    localTime: weather.current.time,
    isDay: weather.current.is_day,
    current: {
      temperature: weather.current.temperature_2m,
      feelsLike: weather.current.apparent_temperature,
      description,
      icon,
      min: weather.daily.temperature_2m_min[0],
      max: weather.daily.temperature_2m_max[0],

      humidity: weather.current.relative_humidity_2m,
      windSpeed: weather.current.wind_speed_10m,
      precipitation: weather.current.precipitation,
    },
    forecast: weather.daily.time.map((time, index) => ({
      date: time,
      maxTemp: weather.daily.temperature_2m_max[index],
      minTemp: weather.daily.temperature_2m_min[index],
      description: weatherIcoDisc(weather.daily.weather_code[index], 1)
        .description,
      icon: weatherIcoDisc(weather.daily.weather_code[index], 1).icon,
    })),
  };
}
function formatDate(localTime, isDay) {
  const date = new Date(localTime);

  const datePart = date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const timePart = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const dayPart = isDay ? "Day" : "Night";

  return `${datePart} · ${timePart} · ${dayPart}`;
}
function getFeelsMessage(temperature, feelsLike) {
  const tempDiff = convertTemp(temperature) - convertTemp(feelsLike);
  if (tempDiff > 0) {
    return `${tempDiff.toFixed(1)}° cooler than actual`;
  } else if (tempDiff < 0) {
    return `${Math.abs(tempDiff).toFixed(1)}° warmer than actual`;
  } else {
    return "Same as actual";
  }
}
function getWindMessage(windSpeed) {
  if (windSpeed < 6) {
    return "Calm";
  } else if (windSpeed < 20) {
    return "Light breeze";
  } else if (windSpeed < 39) {
    return "Moderate wind";
  } else if (windSpeed < 62) {
    return "Strong wind";
  } else {
    return "Very strong wind";
  }
}
function getPrecipitationMessage(precipitation) {
  if (precipitation === 0) {
    return "No precipitation right now";
  } else if (precipitation < 0.7) {
    return "Light precipitation";
  } else if (precipitation < 2) {
    return "Moderate precipitation";
  } else {
    return "Heavy precipitation";
  }
}
async function loadWeather(cityName) {
  try {
    const city = await getCity(cityName);
    const weather = await getWeather(city.latitude, city.longitude);
    return formattedData(city, weather);
  } catch (error) {
    searchForm.classList.add("error");
    searchInput.value = "";
    searchInput.placeholder =
      error.name === "TypeError"
        ? "Connection problem, try again"
        : error.message;
  }
}
function renderForecast(forecast) {
  const coldest = Math.min(...forecast.map((day) => day.minTemp));
  const hottest = Math.max(...forecast.map((day) => day.maxTemp));
  const totalRange = hottest - coldest;
  document.querySelector(".eyebrow").classList.remove("hide");
  const cards = forecast.map((day, index) => {
    const left = ((day.minTemp - coldest) / totalRange) * 100;
    const width = ((day.maxTemp - day.minTemp) / totalRange) * 100;
    const todayClass = index === 0 ? "today" : "";
    const date = new Date(`${day.date}T00:00`);
    const dayName =
      index === 0
        ? "Today"
        : date.toLocaleDateString("en-GB", {
            weekday: "short",
          });
    const shortDate = date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
    return ` <li class="dayCard ${todayClass}" style="--i: ${index}">
                    <div class="date"><b>${dayName}</b><small>${shortDate}</small></div>
                    <div class="cond">
                      <i data-lucide="${day.icon}" class="icon"></i
                      ><span>${day.description}</span>
                    </div>
                    <div class="range" style="--l: ${left}%; --w: ${width}%">
                      <span class="rangeFill"></span>
                    </div>
                    <div class="temp">
                      <span class="maxTemp">${convertTemp(day.maxTemp).toFixed(1)}°</span>
                      <span class="minTemp">${convertTemp(day.minTemp).toFixed(1)}°</span>
                    </div>
                  </li>`;
  });
  daysCardList.innerHTML = cards.join("");
}
function renderPage(data) {
  const date = new Date(data.localTime);
  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  let pos =
    ((data.current.temperature - data.current.min) /
      (data.current.max - data.current.min)) *
    100;
  pos = Math.min(100, Math.max(0, pos));
  const feelsMessage = getFeelsMessage(
    data.current.temperature,
    data.current.feelsLike,
  );
  const windMessage = getWindMessage(data.current.windSpeed);
  const precipitationMessage = getPrecipitationMessage(
    data.current.precipitation,
  );
  heroCard.innerHTML = `<div class="heroIcon"><i data-lucide=${data.current.icon}></i></div>
            <div class="heroTop">
              <p class="heroPlace">
                <span data-lucide="map-pin" class="icon"></span>
                <span class="placeName">${data.city}, ${data.country}</span>
              </p>
              <p class="heroDate">${formatDate(data.localTime, data.isDay)}</p>
            </div>
            <div class="heroTemp">
              <span class="heroTempValue">${convertTemp(data.current.temperature).toFixed(1)}</span
              ><span class="heroTempUnit">°${savedUnit}</span>
            </div>
            <div class="heroBottom">
              <p class="heroCondition">${data.current.description}</p>
              <div class="heroRange">
                <div class="rangeTrack">
                  <span class="rangeDot" style="--pos: ${pos}%"></span>
                </div>
                <div class="rangeLabels">
                  <span>Low <strong>${convertTemp(data.current.min).toFixed(1)}°</strong></span>
                  <span>High <strong>${convertTemp(data.current.max).toFixed(1)}°</strong></span>
                </div>
              </div>
            </div>`;

  metricGrid.innerHTML = `<div class="metricCard">
              <div class="metricTop">
                <span class="metricIcon"
                  ><i data-lucide="thermometer" class="icon"></i
                ></span>
                <p>Feels like</p>
              </div>
              <div class="metricInfo"><span>${convertTemp(data.current.feelsLike).toFixed(1)}°</span></div>
              <div class="metricBottom"><p>${feelsMessage}</p></div>
            </div>
            <div class="metricCard">
              <div class="metricTop">
                <span class="metricIcon"
                  ><i data-lucide="droplet" class="icon"></i
                ></span>
                <p>Humidity</p>
              </div>
              <div class="metricInfo"><span>${data.current.humidity}%</span></div>
              <div class="metricBottom">
                <div class="bar" style="--v: ${data.current.humidity}%"><span></span></div>
              </div>
            </div>
            <div class="metricCard">
              <div class="metricTop">
                <span class="metricIcon"
                  ><i data-lucide="wind" class="icon"></i
                ></span>
                <p>Wind</p>
              </div>
              <div class="metricInfo"><span>${convertWind(data.current.windSpeed).toFixed(1)}</span><small>${savedUnit === "C" ? "km/h" : "mph"}</small></div>
              <div class="metricBottom">${windMessage}</div>
            </div>
            <div class="metricCard">
              <div class="metricTop">
                <span class="metricIcon"
                  ><i data-lucide="cloud-rain" class="icon"></i
                ></span>
                <p>Precipitation</p>
              </div>
              <div class="metricInfo">
                <span class="precipitaitonText">${data.current.precipitation}</span><small>mm</small>
              </div>
              <div class="metricBottom">${precipitationMessage}</div>
            </div>`;
  footer.innerHTML = `<span>Weather for ${data.city}, ${data.country} · Updated ${time}</span>
      <span>Temperatures in °${savedUnit} · Wind in ${savedUnit === "C" ? "km/h" : "mph"}</span>    <span class="footerLink"
        ><a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          >Weather data by Open-Meteo.com</a
        ></span
      >`;
  renderForecast(data.forecast);

  lucide.createIcons();
}
async function updatePage(cityName) {
  searchBtn.innerHTML = `<i data-lucide="loader" class="icon spin"></i>
`;
  searchBtn.disabled = true;
  lucide.createIcons();
  const data = await loadWeather(cityName);
  searchBtn.innerHTML = `<i data-lucide="arrow-right" class="icon"></i>
`;
  searchBtn.disabled = false;

  lucide.createIcons();

  if (!data) {
    searchInput.value = "";
    return;
  }
  weatherData = data;
  renderPage(data);
}
searchInput.addEventListener("input", () => {
  searchForm.classList.remove("error");
  searchInput.placeholder = "Search city or place";
});
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const cityName = searchInput.value.trim();
  if (!cityName) return;
  if (weatherData?.city.toLowerCase() === cityName.toLowerCase()) {
    searchInput.value = "";
    return;
  }
  updatePage(cityName);

  event.target.reset();
});
updatePage("Karachi");
showActiveUnit();
applyTheme(savedTheme);
