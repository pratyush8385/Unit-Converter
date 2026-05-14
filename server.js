const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ---------------- HOME ---------------- */

app.get("/", (req, res) => {
  res.render("index");
});

/* ---------------- LENGTH ---------------- */

const lengthUnits = {
  millimeter: 0.001,
  centimeter: 0.01,
  meter: 1,
  kilometer: 1000,
  inch: 0.0254,
  foot: 0.3048,
  yard: 0.9144,
  mile: 1609.34,
};

app.get("/length", (req, res) => {
  res.render("length", { result: null });
});

app.post("/length", (req, res) => {
  const { value, fromUnit, toUnit } = req.body;

  const valueInMeters = value * lengthUnits[fromUnit];
  const result = valueInMeters / lengthUnits[toUnit];

  res.render("length", { result });
});

/* ---------------- WEIGHT ---------------- */

const weightUnits = {
  milligram: 0.001,
  gram: 1,
  kilogram: 1000,
  ounce: 28.3495,
  pound: 453.592,
};

app.get("/weight", (req, res) => {
  res.render("weight", { result: null });
});

app.post("/weight", (req, res) => {
  const { value, fromUnit, toUnit } = req.body;

  const valueInGrams = value * weightUnits[fromUnit];
  const result = valueInGrams / weightUnits[toUnit];

  res.render("weight", { result });
});

/* ---------------- TEMPERATURE ---------------- */

app.get("/temperature", (req, res) => {
  res.render("temperature", { result: null });
});

app.post("/temperature", (req, res) => {
  let { value, fromUnit, toUnit } = req.body;

  value = parseFloat(value);

  let celsius;

  // Convert to Celsius first
  if (fromUnit === "Celsius") {
    celsius = value;
  } else if (fromUnit === "Fahrenheit") {
    celsius = (value - 32) * (5 / 9);
  } else {
    celsius = value - 273.15;
  }

  let result;

  // Convert from Celsius to target
  if (toUnit === "Celsius") {
    result = celsius;
  } else if (toUnit === "Fahrenheit") {
    result = (celsius * 9 / 5) + 32;
  } else {
    result = celsius + 273.15;
  }

  res.render("temperature", { result });
});

/* ---------------- SERVER ---------------- */

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});