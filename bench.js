"use strict";

const supplyVolts = 12;
const availableLoads = [3, 6, 12, 24];
const fullScaleAmperes = 4;

function readLoad(ohms) {
  if (!availableLoads.includes(ohms)) throw new RangeError("Choose a resistance from the bench.");
  return { volts: supplyVolts, ohms, amperes: supplyVolts / ohms };
}

function needleDegrees(amperes) {
  if (!Number.isFinite(amperes) || amperes < 0 || amperes > fullScaleAmperes) {
    throw new RangeError("Current is outside the meter scale.");
  }
  return -58 + 116 * amperes / fullScaleAmperes;
}

function drawScale(scale) {
  const ns = "http://www.w3.org/2000/svg";
  function point(angle, radius) {
    const radians = angle * Math.PI / 180;
    return [230 + radius * Math.sin(radians), 224 - radius * Math.cos(radians)];
  }
  for (let step = 0; step <= 40; step++) {
    const amp = step / 10;
    const angle = needleDegrees(amp);
    const major = step % 10 === 0;
    const [x1, y1] = point(angle, 158);
    const [x2, y2] = point(angle, major ? 177 : step % 5 === 0 ? 171 : 166);
    const tick = document.createElementNS(ns, "line");
    for (const [name, value] of Object.entries({ x1, y1, x2, y2, stroke: "#374239", "stroke-width": major ? 2.5 : 1.2 })) {
      tick.setAttribute(name, value);
    }
    scale.append(tick);
    if (major) {
      const [x, y] = point(angle, 192);
      const label = document.createElementNS(ns, "text");
      for (const [name, value] of Object.entries({ x, y: y + 7, fill: "#374239", "font-family": "Georgia,serif", "font-size": 21, "text-anchor": "middle" })) {
        label.setAttribute(name, value);
      }
      label.textContent = String(amp);
      scale.append(label);
    }
  }
}

function startBench() {
  const byId = id => document.getElementById(id);
  const needle = byId("needle");
  const measure = byId("measure");
  const records = byId("records");
  const measuredLoads = new Map([[6, readLoad(6)]]);
  let selected = readLoad(6);
  drawScale(byId("scale"));

  function reveal() {
    const value = selected.amperes.toFixed(2);
    byId("reading").replaceChildren(value + " ", Object.assign(document.createElement("span"), { textContent: "A" }));
    byId("meterTitle").textContent = "Current is " + value + " amperes.";
    needle.style.transform = "rotate(" + needleDegrees(selected.amperes) + "deg)";
    needle.style.visibility = "visible";
    byId("feedback").textContent = "12 V ÷ " + selected.ohms + " Ω = " + value + " A.";
    measure.disabled = true;
    if (!measuredLoads.has(selected.ohms)) {
      measuredLoads.set(selected.ohms, selected);
      const row = records.insertRow();
      for (const text of ["12 V", selected.ohms + " Ω", value + " A"]) {
        row.insertCell().textContent = text;
      }
    }
  }

  byId("loads").addEventListener("change", event => {
    selected = readLoad(Number(event.target.value));
    byId("loadLabel").textContent = selected.ohms + " Ω";
    byId("circuitTitle").textContent = "A 12-volt ideal source, a " + selected.ohms + "-ohm resistor and an ammeter wired in series.";
    needle.style.visibility = "hidden";
    byId("reading").textContent = "Covered";
    byId("meterTitle").textContent = "Needle covered while you predict the current.";
    byId("feedback").textContent = "The " + selected.ohms + " Ω load is connected. Predict the reading, then uncover the meter.";
    measure.disabled = false;
  });
  measure.addEventListener("click", reveal);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { readLoad, needleDegrees };
} else {
  startBench();
}
