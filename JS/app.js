/* =========================================================
   Mathalex Station Météo.
   ========================================================= */

(function () {
  "use strict";

  // ---------- Références DOM ----------
  const form = document.getElementById("weatherForm");
  const cityInput = document.getElementById("cityInput");
  const cityError = document.getElementById("cityError");
  const loading = document.getElementById("loading");
  const apiError = document.getElementById("apiError");
  const weatherCard = document.getElementById("weatherCard");

  const cityNameEl = document.getElementById("cityName");
  const countryNameEl = document.getElementById("countryName");
  const updatedAtEl = document.getElementById("updatedAt");
  const temperatureEl = document.getElementById("temperature");
  const windSpeedEl = document.getElementById("windSpeed");
  const statusLabelEl = document.getElementById("statusLabel");
  const iconWrap = document.getElementById("iconWrap");
  const weatherBg = document.getElementById("weatherBg");

  const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
  const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

  // ---------- Table de décodage des codes météo (WMO) ----------
  // Associe un code weathercode à un libellé clair et à une icône.
  const WEATHER_CODES = {
    0: { label: "Ensoleillé", icon: "sun" },
    1: { label: "Peu nuageux", icon: "sun" },
    2: { label: "Nuageux", icon: "cloud" },
    3: { label: "Couvert", icon: "cloud" },
    45: { label: "Brumeux", icon: "fog" },
    48: { label: "Brumeux", icon: "fog" },
    51: { label: "Pluvieux", icon: "rain" },
    53: { label: "Pluvieux", icon: "rain" },
    55: { label: "Pluvieux", icon: "rain" },
    56: { label: "Pluvieux", icon: "rain" },
    57: { label: "Pluvieux", icon: "rain" },
    61: { label: "Pluvieux", icon: "rain" },
    63: { label: "Pluvieux", icon: "rain" },
    65: { label: "Pluvieux", icon: "rain" },
    66: { label: "Pluvieux", icon: "rain" },
    67: { label: "Pluvieux", icon: "rain" },
    71: { label: "Neigeux", icon: "snow" },
    73: { label: "Neigeux", icon: "snow" },
    75: { label: "Neigeux", icon: "snow" },
    77: { label: "Neigeux", icon: "snow" },
    80: { label: "Pluvieux", icon: "rain" },
    81: { label: "Pluvieux", icon: "rain" },
    82: { label: "Pluvieux", icon: "rain" },
    85: { label: "Neigeux", icon: "snow" },
    86: { label: "Neigeux", icon: "snow" },
    95: { label: "Orageux", icon: "storm" },
    96: { label: "Orageux", icon: "storm" },
    99: { label: "Orageux", icon: "storm" }
  };

  function decodeWeatherCode(code) {
    return WEATHER_CODES[code] || { label: "Indéterminé", icon: "cloud" };
  }

  // ---------- Photos d'arrière-plan (une par condition météo) ----------
  // Photos libres de droits (licence Unsplash), hébergées sur images.unsplash.com
  const WEATHER_PHOTOS = {
    sun: "https://images.unsplash.com/photo-1746824578009-f0dfa90cc15e?auto=format&fit=crop&w=1920&q=80",
    cloud: "https://images.unsplash.com/photo-1649231238168-1efdb4611617?auto=format&fit=crop&w=1920&q=80",
    fog: "https://images.unsplash.com/photo-1764111812995-b73ff58fc7d7?auto=format&fit=crop&w=1920&q=80",
    rain: "https://images.unsplash.com/photo-1736098740424-dd4e4e3b7fa0?auto=format&fit=crop&w=1920&q=80",
    snow: "https://images.unsplash.com/photo-1754875177745-b09fcb123125?auto=format&fit=crop&w=1920&q=80",
    storm: "https://images.unsplash.com/photo-1763568972598-02eeb63efce1?auto=format&fit=crop&w=1920&q=80"
  };

  // Change la photo de fond avec un fondu enchaîné : l'image suivante est
  // préchargée avant la transition pour éviter un « flash » à vide.
  function setBackgroundPhoto(iconName) {
    const url = WEATHER_PHOTOS[iconName] || WEATHER_PHOTOS.cloud;

    if (weatherBg.dataset.currentUrl === url) {
      return;
    }

    const preload = new Image();
    preload.onload = function () {
      weatherBg.style.opacity = "0";
      window.setTimeout(function () {
        weatherBg.style.backgroundImage = "url('" + url + "')";
        weatherBg.style.opacity = "1";
        weatherBg.dataset.currentUrl = url;
      }, 350);
    };
    preload.src = url;
  }

  // ---------- Validation / accessibilité ----------
  function setInvalid() {
    cityInput.setAttribute("aria-invalid", "true");
    cityError.hidden = false;
  }

  function clearInvalid() {
    cityInput.removeAttribute("aria-invalid");
    cityError.hidden = true;
  }

  cityInput.addEventListener("input", function () {
    if (cityInput.value.trim().length > 0) {
      clearInvalid();
    }
  });

  // ---------- Affichage des états ----------
  function showLoading() {
    loading.hidden = false;
    apiError.hidden = true;
    weatherCard.hidden = true;
  }

  function hideLoading() {
    loading.hidden = true;
  }

  function showApiError(message) {
    apiError.textContent = message;
    apiError.hidden = false;
    weatherCard.hidden = true;
  }

  function hideApiError() {
    apiError.hidden = true;
  }

  // ---------- Icône météo ----------
  // Affiche uniquement l'image correspondant à la condition météo actuelle
  // (soleil, nuage, brume, pluie, neige, orage) et masque les autres.
  function setIcon(iconName) {
    const icons = iconWrap.querySelectorAll(".icon");
    icons.forEach(function (icon) {
      const isMatch = icon.classList.contains("icon-" + iconName);
      icon.classList.toggle("is-active", isMatch);
    });
  }
  

  // ---------- Rendu du relevé ----------
  function renderWeather(cityLabel, countryLabel, temperature, windSpeed, weatherCode) {
    const decoded = decodeWeatherCode(weatherCode);

    cityNameEl.textContent = cityLabel;
    countryNameEl.textContent = countryLabel;
    temperatureEl.textContent = temperature.toFixed(1) + "°C";
    windSpeedEl.textContent = windSpeed.toFixed(1) + " km/h";
    statusLabelEl.textContent = decoded.label;
    setIcon(decoded.icon);
    setBackgroundPhoto(decoded.icon);

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    updatedAtEl.textContent = hh + ":" + mm;

    weatherCard.hidden = false;
  }

  // ---------- Appel des API ----------
  async function fetchCoordinates(cityQuery) {
    const url = GEOCODING_URL + "?name=" + encodeURIComponent(cityQuery) + "&count=1&language=fr";
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("NOT_FOUND");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("NOT_FOUND");
    }

    return data.results[0];
  }

  async function fetchCurrentWeather(latitude, longitude) {
    const url =
      FORECAST_URL +
      "?latitude=" + encodeURIComponent(latitude) +
      "&longitude=" + encodeURIComponent(longitude) +
      "&current_weather=true";

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("NOT_FOUND");
    }

    const data = await response.json();

    if (!data.current_weather) {
      throw new Error("NOT_FOUND");
    }

    return data.current_weather;
  }

  async function handleSearch(cityQuery) {
    showLoading();

    try {
      const place = await fetchCoordinates(cityQuery);
      const weather = await fetchCurrentWeather(place.latitude, place.longitude);

      hideApiError();
      renderWeather(
        place.name || cityQuery,
        place.country || "—",
        weather.temperature,
        weather.windspeed,
        weather.weathercode
      );
    } catch (error) {
      if (error.message === "NOT_FOUND") {
        showApiError("Aucun résultat trouvé pour cette recherche. Veuillez vérifier l'orthographe.");
      } else {
        showApiError("Connexion impossible. Veuillez vérifier votre accès à internet.");
      }
    } finally {
      hideLoading();
    }
  }

  // ---------- Soumission du formulaire ----------
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const cityQuery = cityInput.value.trim();

    if (cityQuery.length === 0) {
      setInvalid();
      return;
    }

    clearInvalid();
    handleSearch(cityQuery);
  });
})();
