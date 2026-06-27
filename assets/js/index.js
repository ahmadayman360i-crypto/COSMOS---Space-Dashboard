// ============================================================
// COSMOS SPACE DASHBOARD — app.js
// ============================================================


// ─────────────────────────────────────────────────────────
// 1. NAVIGATION — Show/Hide Sections
// ─────────────────────────────────────────────────────────
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.app-section');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const targetSection = link.dataset.section;

    // Hide all sections
    sections.forEach(section => {
      section.classList.add('hidden');
    });

    // Show the selected section
    document.getElementById(targetSection).classList.remove('hidden');

    // Update active state in navbar
    navLinks.forEach(nav => {
      nav.classList.remove('bg-blue-500/10', 'text-blue-400');
      nav.classList.add('text-slate-300');
    });

    link.classList.add('bg-blue-500/10', 'text-blue-400');
    link.classList.remove('text-slate-300');
  });
});


// ─────────────────────────────────────────────────────────
// 2. NASA APOD — Astronomy Picture of the Day
// ─────────────────────────────────────────────────────────
function todInSpace() {
  const url = 'https://api.nasa.gov/planetary/apod?api_key=cCZcW3D7iSZhUWcCR0kFgdonROrbQER24CXEZRXJ';

  fetch(url)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      return res.json();
    })
    .then(data => {
      document.getElementById('apod-title').textContent       = data.title;
      document.getElementById('apod-image').src               = data.url;
      document.getElementById('apod-explanation').textContent = data.explanation;
      document.getElementById('apod-date-info').textContent   = data.date;
      document.getElementById('apod-media-type').textContent  = data.media_type;
    })
    .catch(err => console.error('APOD fetch failed:', err));
}


// ─────────────────────────────────────────────────────────
// 3. UPCOMING LAUNCHES
// ─────────────────────────────────────────────────────────
const LAUNCHES_URL = "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";

async function fetchLaunches() {
  try {
    const response = await fetch(LAUNCHES_URL);
    if (!response.ok) throw new Error("Network response was not ok");

    const data     = await response.json();
    const launches = data.results;

    if (launches && launches.length > 0) {
      renderFeaturedLaunch(launches[0]);       // أول launch في الـ Featured
      renderLaunchesGrid(launches.slice(1));   // الباقي في الـ Grid
    }
  } catch (error) {
    console.error("Error fetching launch data:", error);
  }
}

// ── Helper: Status Badge ──
function getStatusBadge(statusAbbrev) {
  const status = statusAbbrev?.toUpperCase();
  if (status === "GO")  return `<span class="px-3 py-1 bg-green-500/20  text-green-400  rounded-full text-sm font-semibold">${status}</span>`;
  if (status === "TBC") return `<span class="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-semibold">${status}</span>`;
  return                       `<span class="px-3 py-1 bg-blue-500/20   text-blue-400   rounded-full text-sm font-semibold">${status || "TBD"}</span>`;
}

// ── Render: Featured Launch ──
function renderFeaturedLaunch(launch) {
  const featuredContainer = document.getElementById("featured-launch");
  const launchDate        = new Date(launch.net);
  const launchImage       = launch.image?.image_url
    || 'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=600';

  featuredContainer.innerHTML = `
    <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
      <div class="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">

        <!-- Left: Info -->
        <div class="flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                <i class="fas fa-star"></i> Featured Launch
              </span>
              ${getStatusBadge(launch.status?.abbrev)}
            </div>

            <h3 class="text-3xl font-bold mb-3 leading-tight">${launch.name}</h3>

            <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
              <div class="flex items-center gap-2">
                <i class="fas fa-building"></i>
                <span>${launch.launch_service_provider?.name || "Unknown Provider"}</span>
              </div>
              <div class="flex items-center gap-2">
                <i class="fas fa-rocket"></i>
                <span>${launch.rocket?.configuration?.name || "Rocket Data N/A"}</span>
              </div>
            </div>

            <!-- Countdown -->
            <div class="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
              <i class="fas fa-clock text-2xl text-blue-400"></i>
              <div>
                <p id="featured-countdown" class="text-xl font-bold text-blue-400">Calculating...</p>
                <p class="text-xs text-slate-400">Time Until Launch</p>
              </div>
            </div>

            <!-- Stats Grid -->
            <div class="grid xl:grid-cols-2 gap-4 mb-6">
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-calendar"></i> Launch Date</p>
                <p class="font-semibold">${launchDate.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-clock"></i> Launch Time</p>
                <p class="font-semibold">${launchDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-map-marker-alt"></i> Location</p>
                <p class="font-semibold text-sm line-clamp-1">${launch.pad?.location?.name || "N/A"}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-globe"></i> Pad</p>
                <p class="font-semibold text-sm line-clamp-1">${launch.pad?.name || "N/A"}</p>
              </div>
            </div>

            <p class="text-slate-300 leading-relaxed mb-6">
              ${launch.mission?.description || "No mission description provided for this launch."}
            </p>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col md:flex-row gap-3">
            <button class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> View Full Details
            </button>
            <div class="flex gap-2 self-end md:self-center">
              <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"><i class="far fa-heart"></i></button>
              <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"><i class="fas fa-bell"></i></button>
            </div>
          </div>
        </div>

        <!-- Right: Image -->
        <div class="relative">
          <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
            <img
              src="${launchImage}"
              alt="${launch.name}"
              class="w-full h-full object-cover absolute inset-0"
              onerror="this.src='https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=600'"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>
        </div>

      </div>
    </div>
  `;

  startCountdown(launch.net);
}

// ── Render: Launches Grid ──
function renderLaunchesGrid(launches) {
  const gridContainer = document.getElementById("launches-grid");
  gridContainer.innerHTML = ""; // امسح الـ static cards

  launches.forEach(launch => {
    const launchDate = new Date(launch.net);
    const cardImage  = launch.image?.image_url
      || 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?q=80&w=400';

    const card = document.createElement("div");
    card.className = "bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer";

    card.innerHTML = `
      <div class="relative h-48 bg-slate-900/50 overflow-hidden">
        <img
          src="${cardImage}"
          alt="${launch.name}"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onerror="this.src='https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?q=80&w=400'"
        />
        <div class="absolute top-3 right-3">
          ${getStatusBadge(launch.status?.abbrev)}
        </div>
      </div>

      <div class="p-5">
        <div class="mb-3">
          <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            ${launch.name}
          </h4>
          <p class="text-sm text-slate-400 flex items-center gap-2">
            <i class="fas fa-building text-xs"></i>
            ${launch.launch_service_provider?.name || "Unknown"}
          </p>
        </div>

        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-calendar text-slate-500 w-4"></i>
            <span class="text-slate-300">${launchDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-clock text-slate-500 w-4"></i>
            <span class="text-slate-300">${launchDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-rocket text-slate-500 w-4"></i>
            <span class="text-slate-300">${launch.rocket?.configuration?.name || "N/A"}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
            <span class="text-slate-300 line-clamp-1">${launch.pad?.location?.name || "N/A"}</span>
          </div>
        </div>

        <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
          <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
            Details
          </button>
          <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <i class="far fa-heart"></i>
          </button>
        </div>
      </div>
    `;

    gridContainer.appendChild(card);
  });
}

// ── Live Countdown ──
function startCountdown(targetIsoDate) {
  const countdownEl = document.getElementById("featured-countdown");
  const targetTime  = new Date(targetIsoDate).getTime();

  function updateCountdown() {
    const difference = targetTime - Date.now();

    if (difference <= 0) {
      countdownEl.innerText = "Liftoff! 🚀";
      clearInterval(timerInterval);
      return;
    }

    const days    = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    countdownEl.innerText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  updateCountdown();
  const timerInterval = setInterval(updateCountdown, 1000);
}


// ─────────────────────────────────────────────────────────
// 4. INIT — بعد ما الـ DOM يكون جاهز
// ─────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  todInSpace();
  fetchLaunches();
});




// ============================================================
// COSMOS — planets.js
// Solar System OpenData API: https://api.le-systeme-solaire.net
// ============================================================

// ─────────────────────────────────────────────────────────
// DATA — Planet IDs + local image map
// (API uses English lowercase names as IDs)
// ─────────────────────────────────────────────────────────
const PLANET_API_IDS = {
  mercury : 'mercure',
  venus   : 'venus',
  earth   : 'terre',
  mars    : 'mars',
  jupiter : 'jupiter',
  saturn  : 'saturne',
  uranus  : 'uranus',
  neptune : 'neptune',
};

const PLANET_IMAGES = {
  mercury : './assets/images/mercury.png',
  venus   : './assets/images/venus.png',
  earth   : './assets/images/earth.png',
  mars    : './assets/images/mars.png',
  jupiter : './assets/images/jupiter.png',
  saturn  : './assets/images/saturn.png',
  uranus  : './assets/images/uranus.png',
  neptune : './assets/images/neptune.png',
};

// Quick facts per planet (static — API doesn't provide these)
const PLANET_FACTS = {
  mercury : ['Closest planet to the Sun','No atmosphere to retain heat','A year lasts only 88 Earth days','Surface temperatures swing 600°C'],
  venus   : ['Hottest planet in the solar system','Rotates backwards compared to most planets','A day on Venus is longer than its year','Atmospheric pressure 90x that of Earth'],
  earth   : ['Only known planet with liquid water','Atmosphere contains 78% nitrogen','Magnetic field protects from solar wind','Formed 4.54 billion years ago'],
  mars    : ['Home to Olympus Mons — tallest volcano','Has the largest canyon: Valles Marineris','A Martian day is 24h 37m','Two small moons: Phobos and Deimos'],
  jupiter : ['Largest planet in the solar system','Great Red Spot is a 400-year-old storm','Has at least 79 known moons','Magnetic field 20,000x stronger than Earth'],
  saturn  : ['Least dense planet — could float on water','Ring system extends 282,000 km','Winds reach 1,800 km/h','Moon Titan has a thick atmosphere'],
  uranus  : ['Rotates on its side (98° axial tilt)','Coldest planetary atmosphere: -224°C','Has 13 known rings','Visited only once by Voyager 2 in 1986'],
  neptune : ['Strongest winds in the solar system','Takes 165 Earth years to orbit the Sun','Moon Triton orbits backwards','Has a storm called the Great Dark Spot'],
};

// ─────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────

// Format big mass numbers: { massValue: 5.97, massExponent: 24 } → "5.97 × 10²⁴ kg"
const SUPERSCRIPTS = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻' };
function toSuperscript(n) {
  return String(n).split('').map(c => SUPERSCRIPTS[c] || c).join('');
}
function formatMass(obj) {
  if (!obj || obj.massValue == null) return 'N/A';
  return `${obj.massValue} × 10${toSuperscript(obj.massExponent)} kg`;
}
function formatVol(obj) {
  if (!obj || obj.volValue == null) return 'N/A';
  return `${obj.volValue} × 10${toSuperscript(obj.volExponent)} km³`;
}
function km(val) {
  return val != null ? `${Number(val).toLocaleString()} km` : 'N/A';
}
function days(val) {
  if (val == null) return 'N/A';
  return Math.abs(val) >= 365
    ? `${(Math.abs(val) / 365.25).toFixed(1)} years`
    : `${Math.abs(val).toFixed(2)} days`;
}

// ─────────────────────────────────────────────────────────
// 1. FETCH a single planet from the API
// ─────────────────────────────────────────────────────────
async function fetchPlanetData(planetKey) {
  const apiId = PLANET_API_IDS[planetKey];
  const url   = `https://api.le-systeme-solaire.net/rest/bodies/${apiId}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${planetKey}: ${res.status}`);
  return res.json();
}

// ─────────────────────────────────────────────────────────
// 2. RENDER planet detail panel (left big card)
// ─────────────────────────────────────────────────────────
function renderPlanetDetail(planetKey, data) {
  // Image
  document.getElementById('planet-detail-image').src = PLANET_IMAGES[planetKey];
  document.getElementById('planet-detail-image').alt = data.englishName;

  // Name
  document.getElementById('planet-detail-name').textContent = data.englishName;

  // Description — API doesn't have a description field, keep a short generated one
  const descriptions = {
    mercury : 'Mercury is the smallest planet and closest to the Sun. Its surface is heavily cratered and experiences extreme temperature variations.',
    venus   : 'Venus is the second planet from the Sun and the hottest in the solar system due to its thick CO₂ atmosphere and runaway greenhouse effect.',
    earth   : 'Earth is the third planet from the Sun and the only astronomical object known to harbor life, with vast liquid oceans covering 71% of its surface.',
    mars    : 'Mars is the fourth planet and is known as the Red Planet due to iron oxide on its surface. It hosts the largest volcano and canyon in the solar system.',
    jupiter : 'Jupiter is the largest planet, a gas giant with a mass more than twice all other planets combined and a centuries-old storm called the Great Red Spot.',
    saturn  : 'Saturn is renowned for its stunning ring system made of ice and rock. It is the least dense planet and has dozens of moons including the large Titan.',
    uranus  : 'Uranus is an ice giant that rotates on its side with an axial tilt of 98°. It has 13 rings and 27 known moons named after Shakespearean characters.',
    neptune : 'Neptune is the farthest planet, an ice giant with supersonic winds. Its largest moon Triton orbits in the opposite direction to Neptune\'s rotation.',
  };
  document.getElementById('planet-detail-description').textContent =
    descriptions[planetKey] || 'No description available.';

  // Stats grid
  document.getElementById('planet-distance').textContent =
    data.semimajorAxis ? `${(data.semimajorAxis / 1e6).toFixed(1)}M km` : 'N/A';
  document.getElementById('planet-radius').textContent        = km(data.meanRadius);
  document.getElementById('planet-mass').textContent          = formatMass(data.mass);
  document.getElementById('planet-density').textContent       = data.density ? `${data.density} g/cm³` : 'N/A';
  document.getElementById('planet-orbital-period').textContent= days(data.sideralOrbit);
  document.getElementById('planet-rotation').textContent      = data.sideralRotation
    ? `${Math.abs(data.sideralRotation).toFixed(2)} hours` : 'N/A';
  document.getElementById('planet-moons').textContent         = data.moons ? data.moons.length : '0';
  document.getElementById('planet-gravity').textContent       = data.gravity ? `${data.gravity} m/s²` : 'N/A';

  // Discovery info
  document.getElementById('planet-discoverer').textContent    = data.discoveredBy   || 'Known since antiquity';
  document.getElementById('planet-discovery-date').textContent= data.discoveryDate  || 'Ancient';
  document.getElementById('planet-body-type').textContent     = data.bodyType       || 'Planet';
  document.getElementById('planet-volume').textContent        = formatVol(data.vol);

  // Quick facts
  const facts = PLANET_FACTS[planetKey] || [];
  document.getElementById('planet-facts').innerHTML = facts.map(f => `
    <li class="flex items-start">
      <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
      <span class="text-slate-300">${f}</span>
    </li>
  `).join('');

  // Orbital characteristics
  document.getElementById('planet-perihelion').textContent  =
    data.perihelion  ? `${(data.perihelion  / 1e6).toFixed(1)}M km` : 'N/A';
  document.getElementById('planet-aphelion').textContent    =
    data.aphelion    ? `${(data.aphelion    / 1e6).toFixed(1)}M km` : 'N/A';
  document.getElementById('planet-eccentricity').textContent= data.eccentricity != null ? data.eccentricity : 'N/A';
  document.getElementById('planet-inclination').textContent =
    data.inclination != null ? `${data.inclination}°` : 'N/A';
  document.getElementById('planet-axial-tilt').textContent  =
    data.axialTilt   != null ? `${data.axialTilt}°`   : 'N/A';
  document.getElementById('planet-temp').textContent        =
    data.avgTemp     != null ? `${(data.avgTemp - 273.15).toFixed(0)}°C` : 'N/A';
  document.getElementById('planet-escape').textContent      =
    data.escape      != null ? `${(data.escape / 1000).toFixed(1)} km/s` : 'N/A';
}

// ─────────────────────────────────────────────────────────
// 3. PLANET CARD CLICK — load detail on click
// ─────────────────────────────────────────────────────────
function initPlanetCards() {
  const planetCards = document.querySelectorAll('.planet-card');

  planetCards.forEach(card => {
    card.addEventListener('click', async () => {
      const planetKey = card.dataset.planetId;

      // Active state — highlight selected card
      planetCards.forEach(c => c.classList.remove('ring-2', 'ring-blue-400'));
      card.classList.add('ring-2', 'ring-blue-400');

      // Show loading state in detail panel
      document.getElementById('planet-detail-name').textContent = 'Loading...';

      try {
        const data = await fetchPlanetData(planetKey);
        renderPlanetDetail(planetKey, data);
      } catch (err) {
        console.error('Planet fetch failed:', err);
        document.getElementById('planet-detail-name').textContent = 'Error loading data';
      }
    });
  });
}

// ─────────────────────────────────────────────────────────
// 4. INIT — load Earth by default when section is ready
// ─────────────────────────────────────────────────────────
async function initPlanetsSection() {
  initPlanetCards();

  // Highlight Earth card by default
  const earthCard = document.querySelector('[data-planet-id="earth"]');
  if (earthCard) earthCard.classList.add('ring-2', 'ring-blue-400');

  // Load Earth data on page load
  try {
    const data = await fetchPlanetData('earth');
    renderPlanetDetail('earth', data);
  } catch (err) {
    console.error('Default planet load failed:', err);
  }
}

// ─────────────────────────────────────────────────────────
// ADD initPlanetsSection() to your DOMContentLoaded in app.js
// ─────────────────────────────────────────────────────────
// document.addEventListener("DOMContentLoaded", () => {
//   todInSpace();
//   fetchLaunches();
//   initPlanetsSection();   // ← أضف السطر ده
// });