const districts = [
  { name: "Srinagar", state: "Jammu & Kashmir", lon: 74.80, lat: 34.08, flood: 42, heat: 24, drought: 31, aqi: 56, crop: 62, water: 44, ndvi: 71 },
  { name: "Shimla", state: "Himachal Pradesh", lon: 77.17, lat: 31.10, flood: 48, heat: 28, drought: 25, aqi: 45, crop: 68, water: 39, ndvi: 76 },
  { name: "Dehradun", state: "Uttarakhand", lon: 78.03, lat: 30.32, flood: 63, heat: 35, drought: 33, aqi: 51, crop: 70, water: 42, ndvi: 72 },
  { name: "Delhi", state: "NCT Delhi", lon: 77.21, lat: 28.61, flood: 54, heat: 81, drought: 52, aqi: 91, crop: 38, water: 73, ndvi: 24 },
  { name: "Jaipur", state: "Rajasthan", lon: 75.79, lat: 26.91, flood: 29, heat: 86, drought: 82, aqi: 70, crop: 44, water: 84, ndvi: 28 },
  { name: "Lucknow", state: "Uttar Pradesh", lon: 80.95, lat: 26.85, flood: 72, heat: 74, drought: 49, aqi: 78, crop: 58, water: 62, ndvi: 49 },
  { name: "Patna", state: "Bihar", lon: 85.14, lat: 25.59, flood: 89, heat: 69, drought: 41, aqi: 74, crop: 56, water: 68, ndvi: 52 },
  { name: "Guwahati", state: "Assam", lon: 91.74, lat: 26.14, flood: 86, heat: 48, drought: 22, aqi: 49, crop: 71, water: 57, ndvi: 80 },
  { name: "Ahmedabad", state: "Gujarat", lon: 72.57, lat: 23.02, flood: 37, heat: 84, drought: 76, aqi: 72, crop: 49, water: 79, ndvi: 35 },
  { name: "Bhopal", state: "Madhya Pradesh", lon: 77.41, lat: 23.26, flood: 58, heat: 72, drought: 61, aqi: 59, crop: 64, water: 66, ndvi: 54 },
  { name: "Nagpur", state: "Maharashtra", lon: 79.09, lat: 21.15, flood: 49, heat: 78, drought: 74, aqi: 63, crop: 55, water: 72, ndvi: 43 },
  { name: "Bhubaneswar", state: "Odisha", lon: 85.82, lat: 20.30, flood: 77, heat: 66, drought: 38, aqi: 55, crop: 67, water: 51, ndvi: 62 },
  { name: "Mumbai", state: "Maharashtra", lon: 72.88, lat: 19.08, flood: 82, heat: 73, drought: 34, aqi: 68, crop: 36, water: 58, ndvi: 31 },
  { name: "Hyderabad", state: "Telangana", lon: 78.49, lat: 17.39, flood: 45, heat: 80, drought: 70, aqi: 64, crop: 53, water: 75, ndvi: 39 },
  { name: "Bengaluru", state: "Karnataka", lon: 77.59, lat: 12.97, flood: 38, heat: 71, drought: 64, aqi: 58, crop: 61, water: 71, ndvi: 46 },
  { name: "Chennai", state: "Tamil Nadu", lon: 80.27, lat: 13.08, flood: 79, heat: 82, drought: 55, aqi: 62, crop: 52, water: 76, ndvi: 36 },
  { name: "Kochi", state: "Kerala", lon: 76.27, lat: 9.93, flood: 76, heat: 57, drought: 27, aqi: 41, crop: 73, water: 46, ndvi: 82 },
  { name: "Kolkata", state: "West Bengal", lon: 88.36, lat: 22.57, flood: 84, heat: 70, drought: 33, aqi: 76, crop: 57, water: 59, ndvi: 48 }
];

const mapBounds = {
  minLon: 67,
  maxLon: 98,
  minLat: 6,
  maxLat: 37.6
};

const mainlandOutline = [
  [74.8, 37.1], [77.8, 35.5], [79.6, 32.9], [81.0, 31.4], [83.9, 29.4],
  [88.1, 27.8], [92.8, 27.9], [97.2, 28.2], [95.3, 26.0], [93.4, 24.7],
  [91.2, 25.3], [89.8, 26.1], [88.1, 26.5], [88.0, 24.6], [89.7, 23.1],
  [91.7, 22.1], [92.7, 20.8], [93.2, 19.2], [92.0, 18.7], [90.5, 21.0],
  [88.0, 21.7], [86.4, 20.7], [84.9, 19.3], [83.2, 18.0], [82.1, 16.6],
  [80.9, 15.2], [80.3, 13.0], [79.4, 10.8], [78.2, 8.5], [77.5, 8.1],
  [76.8, 9.0], [76.0, 10.5], [75.2, 12.6], [74.2, 14.5], [73.0, 16.3],
  [72.6, 18.9], [72.9, 20.8], [70.4, 22.8], [68.3, 23.9], [69.2, 25.7],
  [70.9, 26.8], [72.7, 27.8], [73.6, 29.5], [74.1, 31.2], [73.8, 33.0],
  [74.8, 37.1]
];

const islandGroups = [
  [[72.0, 12.4], [72.3, 11.5], [72.2, 10.6], [72.0, 10.1]],
  [[92.7, 13.8], [92.9, 12.4], [93.0, 11.1], [92.8, 9.8], [92.6, 8.4]]
];

const layerNames = {
  flood: "Flood",
  heat: "Urban Heat",
  drought: "Drought",
  aqi: "Air Pollution",
  crop: "Crop Stress",
  water: "Water Scarcity"
};

const factors = {
  flood: ["3-day rainfall anomaly", "River discharge", "Low elevation", "Soil saturation"],
  heat: ["Land surface temperature", "Impervious surface", "Tree canopy deficit", "Night heat retention"],
  drought: ["Rainfall deficit", "NDVI anomaly", "Soil moisture stress", "Reservoir storage"],
  aqi: ["PM2.5 trend", "Wind stagnation", "Thermal inversion", "Urban emissions"],
  crop: ["NDVI trajectory", "Rainfall timing", "Soil moisture", "Heat stress"],
  water: ["Reservoir storage", "Groundwater trend", "Demand forecast", "Rainfall outlook"]
};

const evidence = {
  flood: "INSAT cloud bands, IMD rainfall grids, and CWC river observations indicate elevated runoff potential.",
  heat: "Thermal satellite signatures and land-use intensity show persistent night-time heat retention.",
  drought: "Resourcesat NDVI anomaly and rainfall deficit indicate vegetation stress in the last 21 days.",
  aqi: "CPCB station trend, low wind ventilation, and regional aerosol loading indicate poor dispersion.",
  crop: "NDVI trajectory, rainfall timing, and heat exposure suggest stress during sensitive crop stages.",
  water: "CWC reservoir storage, rainfall outlook, and demand trend show depletion risk under current usage."
};

let activeLayer = "flood";
let selected = districts[10];

const canvas = document.getElementById("indiaCanvas");
const ctx = canvas.getContext("2d");

function colorFor(value) {
  if (value >= 75) return "#c44d4d";
  if (value >= 55) return "#d9932f";
  return "#3c8d4d";
}

function project(lon, lat) {
  const w = canvas.width;
  const h = canvas.height;
  const padX = w * 0.08;
  const padY = h * 0.06;
  const usableW = w - padX * 2;
  const usableH = h - padY * 2;

  return {
    x: padX + ((lon - mapBounds.minLon) / (mapBounds.maxLon - mapBounds.minLon)) * usableW,
    y: padY + ((mapBounds.maxLat - lat) / (mapBounds.maxLat - mapBounds.minLat)) * usableH
  };
}

function traceCoordinates(points) {
  points.forEach(([lon, lat], index) => {
    const p = project(lon, lat);
    if (index === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
}

function drawIndiaBasemap() {
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.beginPath();
  traceCoordinates(mainlandOutline);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#e3f2ef");
  grad.addColorStop(0.44, "#d9eadb");
  grad.addColorStop(1, "#eadfc4");
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(26, 78, 90, .32)";
  ctx.stroke();

  islandGroups.forEach((group) => {
    group.forEach(([lon, lat]) => {
      const p = project(lon, lat);
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, 5, 9, 0.2, 0, Math.PI * 2);
      ctx.fillStyle = "#d9eadb";
      ctx.fill();
      ctx.strokeStyle = "rgba(26, 78, 90, .26)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  });

  const rivers = [
    [[78.3, 30.9], [80.1, 28.6], [83.2, 26.0], [86.0, 25.0], [88.5, 24.0]],
    [[81.9, 22.0], [83.0, 20.5], [85.1, 19.4]],
    [[76.2, 19.0], [78.5, 18.0], [80.2, 16.6]],
    [[74.4, 21.8], [76.0, 21.2], [78.1, 21.5]]
  ];
  ctx.strokeStyle = "rgba(35, 100, 170, .23)";
  ctx.lineWidth = 6;
  rivers.forEach((river) => {
    ctx.beginPath();
    traceCoordinates(river);
    ctx.stroke();
  });

  const graticules = [
    { lon: 70 }, { lon: 80 }, { lon: 90 }, { lat: 10 }, { lat: 20 }, { lat: 30 }
  ];
  ctx.strokeStyle = "rgba(23, 32, 38, .08)";
  ctx.lineWidth = 1;
  graticules.forEach((line) => {
    ctx.beginPath();
    if (line.lon) {
      traceCoordinates([[line.lon, mapBounds.minLat], [line.lon, mapBounds.maxLat]]);
    } else {
      traceCoordinates([[mapBounds.minLon, line.lat], [mapBounds.maxLon, line.lat]]);
    }
    ctx.stroke();
  });
}

function districtToCanvas(d) {
  return project(d.lon, d.lat);
}

function drawMap() {
  drawIndiaBasemap();
  districts.forEach((d) => {
    const { x, y } = districtToCanvas(d);
    const value = d[activeLayer];
    const radius = d.name === selected.name ? 18 : 10 + value / 12;
    ctx.beginPath();
    ctx.arc(x, y, radius + 8, 0, Math.PI * 2);
    ctx.fillStyle = colorFor(value) + "30";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = colorFor(value);
    ctx.fill();
    ctx.lineWidth = d.name === selected.name ? 4 : 2;
    ctx.strokeStyle = "white";
    ctx.stroke();
    ctx.fillStyle = "#172026";
    ctx.font = "700 16px system-ui";
    if (d.name === selected.name) ctx.fillText(d.name, x + 18, y - 14);
  });
}

function setActiveLayer(layer) {
  activeLayer = layer;
  document.querySelectorAll("#layerPicker button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.layer === layer);
  });
  updateDistrictPanel();
  drawMap();
}

function updateDistrictPanel() {
  const value = selected[activeLayer];
  document.getElementById("selectedState").textContent = selected.state;
  document.getElementById("selectedDistrict").textContent = selected.name;
  document.getElementById("riskScore").textContent = value;
  document.getElementById("evidenceText").textContent = evidence[activeLayer];
  document.getElementById("confidenceMetric").textContent = `${Math.min(94, 71 + Math.round(value / 5))}%`;

  const factorList = document.getElementById("factorList");
  factorList.innerHTML = factors[activeLayer].map((factor, index) => {
    const width = Math.max(24, Math.min(96, value - index * 9 + selected.ndvi / 8));
    return `<div class="factor"><b>${factor}</b><div><i style="width:${width}%"></i></div></div>`;
  }).join("");

  document.getElementById("cropAdvice").textContent =
    `${selected.name}: recommend millet, pulses, or short-duration paddy where rainfall uncertainty is high. Sowing should follow the next stable rainfall window; add irrigation protection during flowering.`;
  document.getElementById("irrigationAdvice").textContent =
    `Prioritize micro-irrigation and stage-based watering. Current water stress index is ${selected.water}/100, so schedule protective irrigation before peak heat days.`;
  document.getElementById("yieldAdvice").textContent =
    `Yield risk is ${selected.crop >= 60 ? "elevated" : "moderate"}. Watch NDVI decline and humidity-driven disease windows over the next 14 days.`;
  document.getElementById("reservoirAdvice").textContent =
    `Reservoir depletion risk near ${selected.name} is ${selected.water}/100. Combine CWC storage trend with 7-day rainfall forecast before release decisions.`;
  document.getElementById("groundwaterAdvice").textContent =
    `Groundwater watch: demand pressure and rainfall variability suggest managed recharge zones and crop water budgeting.`;
  document.getElementById("releaseAdvice").textContent =
    `Recommended release policy: maintain drinking-water reserve, release gradually for irrigation, and retain flood cushion when upstream rainfall anomaly exceeds threshold.`;
  document.getElementById("urbanAdvice").textContent =
    `Urban heat risk is ${selected.heat}/100. Add shade corridors, cool roofs, and lake-buffer restoration in high-impervious wards.`;
  document.getElementById("warningAdvice").textContent =
    `${layerNames[activeLayer]} warning for ${selected.name}: ${value >= 75 ? "severe response readiness" : value >= 55 ? "watch-level preparedness" : "routine monitoring"}.`;
  document.getElementById("evacAdvice").textContent =
    `Prioritize low-lying settlements, hospitals, power substations, and road chokepoints. Use satellite flood extent and population exposure layers.`;
  document.getElementById("infraAdvice").textContent =
    `Infrastructure vulnerability is driven by ${factors[activeLayer].slice(0, 2).join(" and ")}. Flag roads, bridges, schools, and shelters in the exposed zone.`;
}

function selectNearestDistrict(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const x = (clientX - rect.left) * canvas.width / rect.width;
  const y = (clientY - rect.top) * canvas.height / rect.height;
  let nearest = districts[0];
  let best = Infinity;
  districts.forEach((d) => {
    const p = districtToCanvas(d);
    const dist = Math.hypot(p.x - x, p.y - y);
    if (dist < best) {
      best = dist;
      nearest = d;
    }
  });
  if (best < 80) {
    selected = nearest;
    updateDistrictPanel();
    drawMap();
  }
}

function updateScenario() {
  const rainfall = Number(document.getElementById("rainfall").value);
  const temp = Number(document.getElementById("temperature").value) / 10;
  const urban = Number(document.getElementById("urbanization").value);
  const forest = Number(document.getElementById("deforestation").value);
  const waterUse = Number(document.getElementById("waterUsage").value);
  const release = Number(document.getElementById("release").value);

  document.getElementById("rainOut").textContent = `${rainfall > 0 ? "+" : ""}${rainfall}%`;
  document.getElementById("tempOut").textContent = `+${temp.toFixed(1)}C`;
  document.getElementById("urbanOut").textContent = `+${urban}%`;
  document.getElementById("forestOut").textContent = `+${forest}%`;
  document.getElementById("waterUseOut").textContent = `${waterUse > 0 ? "+" : ""}${waterUse}%`;
  document.getElementById("releaseOut").textContent = `${release > 0 ? "+" : ""}${release}%`;

  const droughtImpact = Math.round(selected.drought + Math.abs(Math.min(0, rainfall)) * .55 + temp * 5 + waterUse * .18);
  const floodImpact = Math.round(selected.flood + Math.max(0, rainfall) * .45 + release * .25 - forest * .12);
  const heatImpact = Math.round(selected.heat + temp * 7 + urban * .38 + forest * .25);
  const cropImpact = Math.round(selected.crop + Math.abs(Math.min(0, rainfall)) * .35 + temp * 4 + waterUse * .12);

  document.getElementById("scenarioCards").innerHTML = [
    `<div><b>Agriculture</b><br>Crop stress rises to ${Math.min(99, cropImpact)}/100. Recommend drought-tolerant varieties and adjusted sowing window.</div>`,
    `<div><b>Water Resources</b><br>Drought-water risk reaches ${Math.min(99, droughtImpact)}/100. Drinking-water reserve and recharge planning become priority.</div>`,
    `<div><b>Cities and Health</b><br>Heat stress reaches ${Math.min(99, heatImpact)}/100. Cool roofs and shaded corridors reduce exposure.</div>`,
    `<div><b>Disaster Risk</b><br>Flood risk becomes ${Math.max(4, Math.min(99, floodImpact))}/100 under reservoir and rainfall assumptions.</div>`
  ].join("");
}

function addChat(role, text) {
  const div = document.createElement("div");
  div.className = role === "user" ? "user-msg" : "assistant-msg";
  div.textContent = text;
  document.getElementById("chatLog").appendChild(div);
  div.scrollIntoView({ behavior: "smooth", block: "end" });
}

function answerQuestion(question) {
  const q = question.toLowerCase();
  if (q.includes("rainfall") && q.includes("20")) {
    return `For Maharashtra, a 20% rainfall decrease pushes drought and water scarcity risk higher in Vidarbha and Marathwada. In ${selected.name}, the twin estimates crop stress near ${Math.min(95, selected.crop + 13)}/100, with key drivers: rainfall deficit, NDVI anomaly, reservoir storage, and heat exposure. Confidence: 87%.`;
  }
  if (q.includes("flood")) {
    const high = districts.filter((d) => d.flood > 75).map((d) => d.name).join(", ");
    return `Highest flood vulnerability in this prototype: ${high}. Evidence combines IMD rainfall, INSAT cloud signatures, CWC river flow, elevation, and historical flood analogs.`;
  }
  if (q.includes("crop")) {
    return `For ${selected.name}, safer choices are millets, pulses, and short-duration varieties when rainfall is uncertain. The twin recommends sowing after a stable rainfall window and protecting flowering-stage irrigation. Confidence: 82%.`;
  }
  if (q.includes("drought")) {
    return `${selected.name} has drought risk ${selected.drought}/100. The main factors are rainfall deficit, soil moisture stress, NDVI decline, and reservoir depletion trend.`;
  }
  if (q.includes("2030") || q.includes("2050")) {
    return `Long-range scenario mode increases uncertainty. By ${q.includes("2050") ? "2050" : "2030"}, heat, water demand, and extreme rainfall variability dominate risk unless green cover, water efficiency, and climate-resilient agriculture improve.`;
  }
  return `${selected.name} ${layerNames[activeLayer]} risk is ${selected[activeLayer]}/100 with ${Math.min(94, 71 + Math.round(selected[activeLayer] / 5))}% confidence. Top factors: ${factors[activeLayer].join(", ")}.`;
}

function generateDistrictPlan() {
  const plan = [
    `${selected.name} action plan:`,
    `1. Activate ${layerNames[activeLayer]} watch for wards/villages above risk threshold ${selected[activeLayer]}/100.`,
    `2. Use ${evidence[activeLayer].toLowerCase()}`,
    `3. Agriculture: shift vulnerable farmers to climate-resilient crop choices and irrigation scheduling.`,
    `4. Water: protect drinking-water reserve and align releases with rainfall forecast.`,
    `5. Disaster desk: pre-position shelters, health teams, and road-clearance assets.`
  ].join(" ");
  document.getElementById("districtPlan").textContent = plan;
}

function runAgent() {
  const feed = document.getElementById("agentFeed");
  const items = [
    `Anomaly detected: ${selected.name} ${layerNames[activeLayer]} risk exceeds district baseline.`,
    `Confidence recalibrated using latest weather-station and satellite-derived features.`,
    `Recommendation generated for ${document.getElementById("roleSelect").value}.`
  ];
  document.getElementById("agentStatus").textContent = "Autonomous scan complete. Three operational signals generated.";
  feed.innerHTML = items.map((item) => `<span>${item}</span>`).join("");
}

document.getElementById("layerPicker").addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (btn) setActiveLayer(btn.dataset.layer);
});

document.getElementById("horizonSelect").addEventListener("change", (event) => {
  document.getElementById("horizonLabel").textContent = event.target.value;
  const multiplier = event.target.value === "2050" ? 1.28 : event.target.value === "2030" ? 1.12 : 1;
  document.getElementById("riskCount").textContent = Math.round(districts.filter((d) => d[activeLayer] * multiplier > 65).length);
});

canvas.addEventListener("click", (event) => selectNearestDistrict(event.clientX, event.clientY));

document.getElementById("copilotForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("copilotInput");
  addChat("user", input.value);
  window.setTimeout(() => addChat("assistant", answerQuestion(input.value)), 220);
});

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.view).classList.add("active");
  });
});

["rainfall", "temperature", "urbanization", "deforestation", "waterUsage", "release"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateScenario);
});

document.getElementById("timeline").addEventListener("input", (event) => {
  const labels = ["Past", "Present", "24 hours", "7 days", "2030", "2040", "2050"];
  document.getElementById("timelineYear").textContent = labels[Number(event.target.value)];
});

document.getElementById("exportBtn").addEventListener("click", generateDistrictPlan);
document.getElementById("runAgentBtn").addEventListener("click", runAgent);

window.addEventListener("resize", drawMap);

updateDistrictPanel();
updateScenario();
drawMap();
