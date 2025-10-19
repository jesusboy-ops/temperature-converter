document.getElementById("convertBtn").addEventListener("click", convertTemperature);

function convertTemperature() {
  const input = document.getElementById("temperatureInput").value;
  const from = document.getElementById("fromUnit").value;
  const to = document.getElementById("toUnit").value;
  const resultPanel = document.getElementById("resultPanel");
  const mainResult = document.getElementById("mainResult");
  const allResults = document.getElementById("allResults");

  // Validate input
  if (input === "" || isNaN(input)) {
    alert("⚠️ Please enter a valid number for the temperature!");
    return;
  }

  const temp = parseFloat(input);

  // Step 1: Convert input to Celsius
  let celsius;
  if (from === "celsius") celsius = temp;
  else if (from === "fahrenheit") celsius = (temp - 32) * (5 / 9);
  else if (from === "kelvin") celsius = temp - 273.15;

  // Step 2: Convert from Celsius to target
  let converted;
  if (to === "celsius") converted = celsius;
  else if (to === "fahrenheit") converted = (celsius * 9) / 5 + 32;
  else if (to === "kelvin") converted = celsius + 273.15;

  // Round results
  converted = converted.toFixed(2);
  const c = celsius.toFixed(2);
  const f = ((celsius * 9) / 5 + 32).toFixed(2);
  const k = (celsius + 273.15).toFixed(2);

  // Step 3: Display results
  mainResult.textContent = `${temp} ${getSymbol(from)} = ${converted} ${getSymbol(to)}`;

  allResults.innerHTML = `
    <li>Celsius: ${c} °C</li>
    <li>Fahrenheit: ${f} °F</li>
    <li>Kelvin: ${k} K</li>
  `;

  resultPanel.style.display = "block";
}

function getSymbol(unit) {
  if (unit === "celsius") return "°C";
  if (unit === "fahrenheit") return "°F";
  if (unit === "kelvin") return "K";
}
