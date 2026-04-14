const apiKey = "2a904af2c782df06d6b28057eb29116f";

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      alert("City not found!");
      return;
    }

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = "Temperature: " + data.main.temp + " °C";
    document.getElementById("desc").innerText = "Weather: " + data.weather[0].description;
    document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerText = "Wind Speed: " + data.wind.speed + " km/h";

  } catch (error) {
    console.log(error);
    alert("Something went wrong!");
  }
}