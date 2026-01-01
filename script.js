function convertTemp() {
    let degree = parseFloat(document.getElementById("degree").value);
    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;
    let result;

    if (isNaN(degree)) {
        document.getElementById("result").innerText = "Enter a value";
        return;
    }

    // Convert input to Celsius first
    if (from === "C") result = degree;
    if (from === "F") result = (degree - 32) * 5/9;
    if (from === "K") result = degree - 273.15;

    // Convert Celsius to target
    if (to === "C") result = result;
    if (to === "F") result = (result * 9/5) + 32;
    if (to === "K") result = result + 273.15;

    document.getElementById("result").innerText =
        result.toFixed(3) + " " + to;
}