const temp = document.getElementById("temp");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convert-btn");
const resetBtn = document.getElementById("reset-btn");

convertBtn.addEventListener("click", () => {
  if (temp.value === "") {
    result.innerText = "Please enter valid temperature";
    return;
  }
  const temperature = Number(temp.value);
  const fromUnit = from.value;
  const toUnit = to.value;

  // console.log(temperature);
  // console.log(fromUnit);
  // console.log(toUnit);

  if (fromUnit === "Celsius" && temperature < -273.15) {
    result.innerText = "Invalid Celsius temperature";
  } else if (fromUnit === "Fahrenheit" && temperature < -459.67) {
    result.innerText = "Invalid Fahrenheit temperature";
  } else if (fromUnit === "Kelvin" && temperature < 0) {
    result.innerText = "Invalid Kelvin temperature";
  } else {
    if (fromUnit === "Celsius" && toUnit === "Celsius") {
      result.innerText = temperature + " °C";
    } else if (fromUnit === "Celsius" && toUnit === "Fahrenheit") {
      const F = (temperature * 9) / 5 + 32;
      result.innerText = F.toFixed(2) + " °F";
    } else if (fromUnit === "Celsius" && toUnit === "kelvin") {
      const K = temperature + 273.15;
      result.innerText = K.toFixed(2) + " K";
    } else if (fromUnit === "Fahrenheit" && toUnit === "Celsius") {
      const C = ((temperature - 32) * 5) / 9;
      result.innerText = C.toFixed(2) + " °C";
    } else if (fromUnit === "Fahrenheit" && toUnit === "Fahrenheit") {
      result.innerText = temperature + " °F";
    } else if (fromUnit === "Fahrenheit" && toUnit === "kelvin") {
      const K = ((temperature - 32) * 5) / 9 + 273.15;
      result.innerText = K.toFixed(2) + " K";
    } else if (fromUnit === "kelvin" && toUnit === "Celsius") {
      const C = temperature - 273.15;
      result.innerText = C.toFixed(2) + " °C";
    } else if (fromUnit === "kelvin" && toUnit === "Fahrenheit") {
      const F = ((temperature - 273.15) * 9) / 5 + 32;
      result.innerText = F.toFixed(2) + " °F";
    } else if (fromUnit === "kelvin" && toUnit === "kelvin") {
      result.innerText = temperature + " K";
    }
  }
});

resetBtn.addEventListener("click", () => {
  temp.value = "";
  from.value = "Celsius";
  to.value = "Fahrenheit";
  result.innerText = "Result will appear here";
});
