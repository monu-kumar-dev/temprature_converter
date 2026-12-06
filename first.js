const temp = document.getElementById("temp");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convert-btn");
const resetBtn = document.getElementById("reset-btn");

convertBtn.addEventListener("click", () => {
  if (temp.value === "") {
    result.innerText = "Please enter valid temperature";
  } else {
    const temperature = Number(temp.value);
    const fromUnit = from.value;
    const toUnit = to.value;

    console.log(temperature);
    console.log(fromUnit);
    console.log(toUnit);
  }
});
