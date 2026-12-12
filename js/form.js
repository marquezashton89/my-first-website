const contactForm = document.querySelector("#contact-form");
if (contactForm) {
const requiredFields = [
{
input: document.querySelector("#name"),
message: "Please enter your name."
},
{
input: document.querySelector("#email"),
message: "Please enter a valid email address, such as name@example.com."
},
{
input: document.querySelector("#subject"),
message: "Please enter a subject for your message."
},
{
input: document.querySelector("#message"),
message: "Please enter a message before submitting."
}
];
function showError(input, message) {
const error = document.querySelector(`#${input.id}-error`);
if (error) {
  error.textContent = message;
}

input.setAttribute("aria-invalid", "true");

}
function clearError(input) {
const error = document.querySelector(`#${input.id}-error`);
if (error) {
  error.textContent = "";
}

input.removeAttribute("aria-invalid");

}
requiredFields.forEach(({ input }) => {
if (input) {
input.addEventListener("input", () => {
clearError(input);
});
}
});
contactForm.addEventListener("submit", (event) => {
let formIsValid = true;
requiredFields.forEach(({ input, message }) => {
  if (!input) {
    formIsValid = false;
    return;
  }

  if (input.value.trim() === "") {
    showError(input, message);
    formIsValid = false;
  } else if (input.type === "email" && !input.validity.valid) {
    showError(input, message);
    formIsValid = false;
  } else {
    clearError(input);
  }
});

if (!formIsValid) {
  event.preventDefault();
}

});
}
const weatherForm = document.querySelector("#weather-form");
const weatherCityInput = document.querySelector("#weather-city");
const weatherStateInput = document.querySelector("#weather-state");
const weatherResult = document.querySelector("#weather-result");
if (weatherForm && weatherCityInput && weatherStateInput && weatherResult) {
weatherForm.addEventListener("submit", (event) => {
event.preventDefault();
const cityName = weatherCityInput.value.trim();
const stateName = weatherStateInput.value.trim();

if (!cityName || !stateName) {
  weatherResult.textContent = "Enter both a city and state.";
  return;
}

weatherResult.textContent =
  `Looking up the weather for ${cityName}, ${stateName}…`;

const searchName = `${cityName}, ${stateName}, United States`;
const geocodingUrl =
  `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchName)}&count=10&countryCode=US&language=en&format=json`;

fetch(geocodingUrl)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not search for that location.");
    }

    return response.json();
  })
  .then((locationData) => {
    const results = locationData.results || [];
    const normalizedState = stateName.toLowerCase();

    const location = results.find((result) =>
      result.admin1?.toLowerCase().includes(normalizedState)
    );

    if (!location) {
      throw new Error(
        `Could not find ${cityName}, ${stateName}. Check the spelling and try again.`
      );
    }

    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=auto`;

    return fetch(weatherUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not retrieve current weather.");
        }

        return response.json();
      })
      .then((weatherData) => ({ location, weatherData }));
  })
  .then(({ location, weatherData }) => {
    const current = weatherData.current;
    const placeName = [location.name, location.admin1]
      .filter(Boolean)
      .join(", ");

    weatherResult.textContent =
      `Current weather in ${placeName}: ` +
      `${current.temperature_2m}°F. ` +
      getWeatherDescription(current.weather_code);
  })
  .catch((error) => {
    weatherResult.textContent =
      error.message || "Weather could not be loaded. Please try again.";
  });

});
}
function getWeatherDescription(weatherCode) {
const descriptions = {
0: "Clear sky",
1: "Mainly clear",
2: "Partly cloudy",
3: "Overcast",
45: "Fog",
48: "Freezing fog",
51: "Light drizzle",
53: "Drizzle",
55: "Heavy drizzle",
61: "Light rain",
63: "Rain",
65: "Heavy rain",
71: "Light snow",
73: "Snow",
75: "Heavy snow",
80: "Rain showers",
81: "Moderate rain showers",
82: "Heavy rain showers",
95: "Thunderstorm",
96: "Thunderstorm with hail",
99: "Heavy thunderstorm with hail"
};
return descriptions[weatherCode] || "Current conditions available";
}
