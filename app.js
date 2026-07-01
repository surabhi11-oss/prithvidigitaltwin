const frameButtons = document.querySelectorAll("[data-frame]");
const frames = document.querySelectorAll(".frame");

const normalizedNames = {
  Orissa: "Odisha",
  Uttaranchal: "Uttarakhand",
  "Jammu and Kashmir": "Jammu & Kashmir",
  "Andaman and Nicobar": "Andaman & Nicobar",
  "Dadra and Nagar Haveli": "Dadra & Nagar Haveli"
};

const stateRisks = {
  "Andaman & Nicobar": { score: 61, type: "coastal storm", drivers: ["Cyclone exposure", "Sea state anomaly", "Coastal assets", "Rainfall burst"], summary: "Island systems need coastal storm and evacuation readiness." },
  Telangana: { score: 70, type: "water stress", drivers: ["Reservoir storage", "Heat stress", "Urban demand", "Rainfall variability"], summary: "Water demand and heat exposure are the dominant near-term risks." },
  "Andhra Pradesh": { score: 76, type: "cyclone and flood", drivers: ["Coastal rainfall", "Cyclone track", "River discharge", "Crop exposure"], summary: "Coastal districts show cyclone rainfall and flood exposure." },
  "Arunachal Pradesh": { score: 58, type: "landslide", drivers: ["Slope instability", "Extreme rainfall", "Forest cover", "Road exposure"], summary: "High-relief terrain needs landslide and transport-risk monitoring." },
  Assam: { score: 86, type: "flood", drivers: ["Brahmaputra discharge", "Rainfall anomaly", "Soil saturation", "Settlement exposure"], summary: "Severe riverine flood watch driven by rainfall and upstream discharge." },
  Bihar: { score: 84, type: "flood", drivers: ["River discharge", "Low elevation", "Rainfall anomaly", "Population exposure"], summary: "Floodplain districts show high exposure and evacuation-planning priority." },
  Chandigarh: { score: 52, type: "urban heat", drivers: ["Heat index", "Impervious surface", "AQI", "Water demand"], summary: "Urban heat and air quality need city-level monitoring." },
  Chhattisgarh: { score: 63, type: "forest fire", drivers: ["Vegetation dryness", "Heat stress", "Forest edge", "Wind"], summary: "Forest-fire and crop-stress risk are both watch-level." },
  "Dadra & Nagar Haveli": { score: 55, type: "rainfall stress", drivers: ["Rainfall burst", "Urban runoff", "Land cover", "Drainage"], summary: "Localized flood and land-use stress require monitoring." },
  "Daman and Diu": { score: 59, type: "coastal flood", drivers: ["Storm surge", "Coastal rainfall", "Wind", "Infrastructure exposure"], summary: "Coastal flood exposure is the primary concern." },
  Delhi: { score: 91, type: "AQI and heat", drivers: ["PM2.5 trend", "Wind stagnation", "Heat island", "Population exposure"], summary: "Severe air-quality and heat risk with high population exposure." },
  Goa: { score: 57, type: "coastal rainfall", drivers: ["Coastal rainfall", "Slope runoff", "Tourism assets", "Wetland buffer"], summary: "Coastal rainfall and slope runoff are watch-level risks." },
  Gujarat: { score: 78, type: "heat and drought", drivers: ["Heat index", "Rainfall deficit", "Groundwater stress", "Coastal exposure"], summary: "Heat, drought, and coastal exposure combine into high climate risk." },
  Haryana: { score: 69, type: "AQI and water", drivers: ["AQI trend", "Groundwater stress", "Crop residue", "Heat exposure"], summary: "Water stress and seasonal air pollution are the leading drivers." },
  "Himachal Pradesh": { score: 62, type: "landslide", drivers: ["Slope instability", "Extreme rainfall", "Road exposure", "Snowmelt"], summary: "Mountain infrastructure is vulnerable under heavy rainfall episodes." },
  "Jammu & Kashmir": { score: 56, type: "snow and flood", drivers: ["Snowmelt", "River rise", "Slope risk", "Temperature anomaly"], summary: "Snowmelt and slope risk need seasonal watch." },
  Jharkhand: { score: 64, type: "heat and forest", drivers: ["Heat stress", "Forest dryness", "Rainfall deficit", "Mining exposure"], summary: "Heat and forest dryness are watch-level threats." },
  Karnataka: { score: 71, type: "urban heat", drivers: ["Urban heat", "Reservoir trend", "Rainfall timing", "Crop stress"], summary: "Urban heat and reservoir stress are the key priorities." },
  Kerala: { score: 76, type: "flood and landslide", drivers: ["Extreme rainfall", "Slope saturation", "River runoff", "Coastal exposure"], summary: "Flood and landslide readiness remains high in vulnerable districts." },
  Lakshadweep: { score: 60, type: "sea level", drivers: ["Sea state", "Cyclone track", "Coastal erosion", "Freshwater stress"], summary: "Island resilience depends on coastal and freshwater monitoring." },
  "Madhya Pradesh": { score: 66, type: "crop stress", drivers: ["Rainfall variability", "Heat exposure", "Soil moisture", "Reservoir trend"], summary: "Crop and water stress are watch-level across central districts." },
  Maharashtra: { score: 74, type: "drought and heat", drivers: ["Rainfall deficit", "Reservoir storage", "NDVI anomaly", "Heat exposure"], summary: "Drought and urban heat watch across Vidarbha and Marathwada." },
  Manipur: { score: 57, type: "landslide", drivers: ["Extreme rainfall", "Slope exposure", "Road access", "Soil saturation"], summary: "Localized landslide and access risks need monitoring." },
  Meghalaya: { score: 67, type: "extreme rainfall", drivers: ["Rainfall intensity", "Slope runoff", "Settlement exposure", "Drainage"], summary: "Extreme rainfall creates flash-flood and slope-risk hotspots." },
  Mizoram: { score: 59, type: "landslide", drivers: ["Slope saturation", "Rainfall intensity", "Road exposure", "Forest cover"], summary: "Landslide watch under intense rainfall episodes." },
  Nagaland: { score: 58, type: "landslide", drivers: ["Rainfall anomaly", "Slope exposure", "Road network", "Soil moisture"], summary: "Mountain-road vulnerability is the central planning issue." },
  Odisha: { score: 79, type: "cyclone and flood", drivers: ["Cyclone rainfall", "Storm surge", "River discharge", "Coastal population"], summary: "Cyclone, coastal flood, and river flood risk are high." },
  Puducherry: { score: 65, type: "coastal flood", drivers: ["Storm surge", "Urban runoff", "Coastal assets", "Rainfall burst"], summary: "Coastal flood and drainage pressure are watch-level." },
  Punjab: { score: 68, type: "water and AQI", drivers: ["Groundwater depletion", "Crop residue", "AQI", "Heat stress"], summary: "Water depletion and seasonal air-quality risk dominate." },
  Rajasthan: { score: 82, type: "heat and drought", drivers: ["Heat index", "Rainfall deficit", "Groundwater stress", "Crop exposure"], summary: "Severe heat and drought vulnerability in arid districts." },
  Sikkim: { score: 61, type: "glacial and landslide", drivers: ["Slope instability", "Glacial lake risk", "Rainfall burst", "Road exposure"], summary: "Mountain hazards and glacial-linked risks need watch." },
  "Tamil Nadu": { score: 73, type: "heat and coastal flood", drivers: ["Heat stress", "Coastal rainfall", "Water demand", "Reservoir trend"], summary: "Heat, water demand, and coastal rainfall drive risk." },
  Tripura: { score: 56, type: "flood", drivers: ["Rainfall burst", "River runoff", "Soil saturation", "Settlement exposure"], summary: "Localized flood risk is watch-level." },
  "Uttar Pradesh": { score: 72, type: "flood and AQI", drivers: ["River discharge", "AQI trend", "Heat exposure", "Population exposure"], summary: "Floodplains and dense urban districts need dual-risk planning." },
  Uttarakhand: { score: 70, type: "landslide and flood", drivers: ["Extreme rainfall", "Slope instability", "River rise", "Pilgrim route exposure"], summary: "Mountain flood and landslide risk need operational readiness." },
  "West Bengal": { score: 81, type: "cyclone and flood", drivers: ["Cyclone rainfall", "Delta exposure", "River discharge", "AQI trend"], summary: "Delta and coastal districts show severe cyclone-flood risk." }
};

function showFrame(id) {
  frames.forEach((frame) => frame.classList.toggle("active", frame.id === id));
  frameButtons.forEach((button) => button.classList.toggle("active", button.dataset.frame === id));
  const activeFrame = document.getElementById(id);
  if (activeFrame) activeFrame.scrollIntoView({ behavior: "smooth", block: "start" });
}

function normalizeStateName(name) {
  return normalizedNames[name] || name;
}

function colorForRisk(score) {
  if (score >= 78) return "#bf4b4b";
  if (score >= 64) return "#cf8a2c";
  return "#4f8f5f";
}

function coordinatesToPath(geometry, project) {
  const polygonToPath = (polygon) => polygon.map((ring) => ring.map(([lon, lat], index) => {
    const [x, y] = project(lon, lat);
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ") + " Z").join(" ");

  if (geometry.type === "Polygon") return polygonToPath(geometry.coordinates);
  if (geometry.type === "MultiPolygon") return geometry.coordinates.map(polygonToPath).join(" ");
  return "";
}

function boundsFor(features) {
  const bounds = { minLon: Infinity, maxLon: -Infinity, minLat: Infinity, maxLat: -Infinity };
  const visit = (coords) => {
    if (typeof coords[0] === "number") {
      bounds.minLon = Math.min(bounds.minLon, coords[0]);
      bounds.maxLon = Math.max(bounds.maxLon, coords[0]);
      bounds.minLat = Math.min(bounds.minLat, coords[1]);
      bounds.maxLat = Math.max(bounds.maxLat, coords[1]);
      return;
    }
    coords.forEach(visit);
  };
  features.forEach((feature) => visit(feature.geometry.coordinates));
  return bounds;
}

function centroidOf(feature) {
  let sumX = 0;
  let sumY = 0;
  let count = 0;
  const visit = (coords) => {
    if (typeof coords[0] === "number") {
      sumX += coords[0];
      sumY += coords[1];
      count += 1;
      return;
    }
    coords.forEach(visit);
  };
  visit(feature.geometry.coordinates);
  return [sumX / count, sumY / count];
}

function updateStatePanel(name) {
  const stateName = normalizeStateName(name);
  const info = stateRisks[stateName] || { score: 62, type: "climate watch", drivers: ["Rainfall anomaly", "Heat exposure", "Land-use change", "Population exposure"], summary: "Watch-level risk based on multi-source climate indicators." };
  document.getElementById("activeStateName").textContent = stateName;
  document.getElementById("activeStateSummary").textContent = info.summary;
  document.getElementById("selectedRegion").textContent = stateName;
  document.getElementById("selectedRisk").textContent = info.score;
  document.getElementById("selectedRiskText").textContent = `${info.type} risk: ${info.summary}`;
  ["factorOne", "factorTwo", "factorThree", "factorFour"].forEach((id, index) => {
    const el = document.getElementById(id);
    el.textContent = info.drivers[index] || "Climate exposure";
    el.style.setProperty("--w", `${Math.max(48, info.score - index * 8)}%`);
  });
}

function activateState(stateName) {
  document.querySelectorAll(".state-shape").forEach((state) => {
    state.classList.toggle("active", state.getAttribute("data-state") === stateName);
  });
  const select = document.getElementById("stateSelect");
  if (select && select.value !== stateName) select.value = stateName;
  updateStatePanel(stateName);
}

async function renderIndiaMap() {
  const svg = document.getElementById("indiaStateMap");
  if (!svg) return;

  try {
    const response = await fetch("india-states-simplified.geojson");
    const geojson = await response.json();
    const bounds = boundsFor(geojson.features);
    const width = 720;
    const height = 760;
    const pad = 28;
    const lonSpan = bounds.maxLon - bounds.minLon;
    const latSpan = bounds.maxLat - bounds.minLat;
    const scale = Math.min((width - pad * 2) / lonSpan, (height - pad * 2) / latSpan);
    const mapWidth = lonSpan * scale;
    const mapHeight = latSpan * scale;
    const offsetX = (width - mapWidth) / 2;
    const offsetY = (height - mapHeight) / 2;
    const project = (lon, lat) => [
      offsetX + (lon - bounds.minLon) * scale,
      offsetY + (bounds.maxLat - lat) * scale
    ];

    svg.innerHTML = "";
    const stateNames = geojson.features.map((feature) => normalizeStateName(feature.properties.name)).sort((a, b) => a.localeCompare(b));
    const select = document.getElementById("stateSelect");
    if (select) {
      select.innerHTML = stateNames.map((name) => `<option>${name}</option>`).join("");
      select.value = "Maharashtra";
      select.addEventListener("change", () => activateState(select.value));
    }

    geojson.features.forEach((feature) => {
      const rawName = feature.properties.name;
      const stateName = normalizeStateName(rawName);
      const score = (stateRisks[stateName] || { score: 62 }).score;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", coordinatesToPath(feature.geometry, project));
      path.setAttribute("class", `state-shape${stateName === "Maharashtra" ? " active" : ""}`);
      path.setAttribute("fill", colorForRisk(score));
      path.setAttribute("data-state", stateName);
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "button");
      path.setAttribute("aria-label", `${stateName}, climate risk ${score}`);
      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = `${stateName}: risk ${score}`;
      path.appendChild(title);
      path.addEventListener("click", () => {
        activateState(stateName);
      });
      path.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          path.dispatchEvent(new Event("click"));
        }
      });
      svg.appendChild(path);

      if (["Maharashtra", "Rajasthan", "Uttar Pradesh", "Odisha", "West Bengal", "Tamil Nadu", "Assam", "Gujarat", "Karnataka", "Delhi"].includes(stateName)) {
        const [lon, lat] = centroidOf(feature);
        const [x, y] = project(lon, lat);
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", x.toFixed(1));
        text.setAttribute("y", y.toFixed(1));
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("class", "state-label");
        text.textContent = stateName === "Uttar Pradesh" ? "UP" : stateName === "West Bengal" ? "WB" : stateName;
        svg.appendChild(text);
      }
    });
    activateState("Maharashtra");
  } catch (error) {
    svg.innerHTML = `<text x="24" y="60" fill="#bf4b4b" font-size="18" font-weight="800">Unable to load local India state map.</text>`;
  }
}

frameButtons.forEach((button) => {
  button.addEventListener("click", () => showFrame(button.dataset.frame));
});

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", () => showFrame(button.dataset.jump));
});

renderIndiaMap();
