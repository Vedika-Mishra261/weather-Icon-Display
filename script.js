const weatherData = {
  sunny: {
    icon: "☀️",
    name: "Sunny",
    label: "Sunny weather",
    description: "Clear skies and bright sunshine. A warm, cheerful day to enjoy the outdoors.",
    background:
      "radial-gradient(circle at 82% 8%, rgba(255, 255, 255, 0.6), transparent 45%), linear-gradient(140deg, #ffd86f 0%, #fdab63 55%, #f07d5a 100%)"
  },
  cloudy: {
    icon: "☁️",
    name: "Cloudy",
    label: "Cloudy weather",
    description: "Soft grey clouds drift across the sky, keeping the sunlight gently hidden.",
    background:
      "radial-gradient(circle at 20% 15%, rgba(255, 255, 255, 0.55), transparent 50%), linear-gradient(140deg, #c6d0dc 0%, #9aabbe 55%, #7d92a8 100%)"
  },
  rainy: {
    icon: "🌧️",
    name: "Rainy",
    label: "Rainy weather",
    description: "Steady rain falls from overcast skies. Grab an umbrella and enjoy the cozy mood.",
    background:
      "radial-gradient(circle at 78% 12%, rgba(255, 255, 255, 0.22), transparent 45%), linear-gradient(140deg, #5f86a8 0%, #3a5a78 55%, #263a52 100%)"
  },
  snowy: {
    icon: "❄️",
    name: "Snowy",
    label: "Snowy weather",
    description: "Light snowflakes float through the cold air, dusting everything in white.",
    background:
      "radial-gradient(circle at 25% 10%, rgba(255, 255, 255, 0.8), transparent 50%), linear-gradient(140deg, #eef5ff 0%, #c9dcf0 55%, #a7c1de 100%)"
  },
  stormy: {
    icon: "⛈️",
    name: "Stormy",
    label: "Stormy weather",
    description: "Thunder rumbles and lightning flashes. Best to stay indoors until it passes.",
    background:
      "radial-gradient(circle at 80% 10%, rgba(120, 140, 180, 0.35), transparent 50%), linear-gradient(140deg, #3a4152 0%, #272d3c 55%, #161a24 100%)"
  },
  foggy: {
    icon: "🌫️",
    name: "Foggy",
    label: "Foggy weather",
    description: "A thick mist hangs in the air, softening the view and slowing the pace.",
    background:
      "radial-gradient(circle at 20% 18%, rgba(255, 255, 255, 0.6), transparent 55%), linear-gradient(140deg, #d8d6d2 0%, #bdbab6 55%, #a3a29f 100%)"
  },
  windy: {
    icon: "🌬️",
    name: "Windy",
    label: "Windy weather",
    description: "Gusts of wind sweep through the trees, sending leaves dancing across the park.",
    background:
      "radial-gradient(circle at 78% 12%, rgba(255, 255, 255, 0.6), transparent 50%), linear-gradient(140deg, #c9f0e6 0%, #9fd6cf 55%, #7bb8bc 100%)"
  }
};

const select = document.getElementById("weather-select");
const display = document.getElementById("weather-display");
const icon = document.getElementById("weather-icon");
const name = document.getElementById("weather-name");
const description = document.getElementById("weather-description");
const layers = document.querySelectorAll(".bg-layer");

let activeLayer = 0;
let swapTimer = null;

function setBackground(background) {
  const nextLayer = layers[1 - activeLayer];
  nextLayer.style.background = background;
  nextLayer.classList.add("is-visible");
  layers[activeLayer].classList.remove("is-visible");
  activeLayer = 1 - activeLayer;
}

function renderWeather(weather) {
  display.classList.add("is-swapping");

  clearTimeout(swapTimer);
  swapTimer = setTimeout(() => {
    icon.textContent = weather.icon;
    icon.setAttribute("aria-label", weather.label);
    name.textContent = weather.name;
    description.textContent = weather.description;
    display.classList.remove("is-swapping");
  }, 180);
}

select.addEventListener("change", () => {
  const weather = weatherData[select.value];

  if (!weather) {
    return;
  }

  renderWeather(weather);
  setBackground(weather.background);
});
