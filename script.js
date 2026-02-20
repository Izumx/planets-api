const planetsList = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];
const planetColors = {
  mercury: "#DEF4FC",
  venus: "#F7CC7F",
  earth: "#545BFE",
  mars: "#FF6A45",
  jupiter: "#ECAD7A",
  saturn: "#FCCB6B",
  uranus: "#65F0D5",
  neptune: "#497EFA",
};

const descriptions = {
  mercury: "Mercury is the smallest planet in the Solar System and the closest to the Sun. Its orbit around the Sun takes 87.97 Earth days, the shortest of all the Sun's planets. Mercury is one of four terrestrial planets in the Solar System, and is a rocky body like Earth.",
  venus: "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the brightest natural object in Earth's night sky after the Moon, Venus can cast shadows and can be, on rare occasion, visible to the naked eye in broad daylight.",
  earth: "Third planet from the Sun and the only known planet to harbor life. About 29.2% of Earth's surface is land with remaining 70.8% is covered with water. Earth's distance from the Sun, physical properties and geological history have allowed life to evolve and thrive.",
  mars: 'Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System, being larger than only Mercury. In English, Mars carries the name of the Roman god of war and is often referred to as the "Red Planet".',
  jupiter: "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets in the Solar System combined.",
  saturn: "Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter. It is a gas giant with an average radius of about nine times that of Earth. It only has one-eighth the average density of Earth; however, with its larger volume, Saturn is over 95 times more massive.",
  uranus: "Uranus is the seventh planet from the Sun. Its name is a reference to the Greek god of the sky, Uranus, who, according to Greek mythology, was the great-grandfather of Ares (Mars), grandfather of Zeus (Jupiter) and father of Cronus (Saturn).",
  neptune: "Neptune is the eighth and farthest-known Solar planet from the Sun. In the Solar System, it is the fourth-largest planet by diameter, the third-most-massive planet, and the densest giant planet. It is 17 times the mass of Earth, slightly more massive than its near-twin Uranus.",
};

let planetsData = {};

async function fetchPlanets() {
  try {
    const res = await fetch("https://api.le-systeme-solaire.net/rest/bodies/");
    const data = await res.json();

    data.bodies.forEach(body => {
      const name = body.englishName.toLowerCase();
      if (planetsList.includes(name)) {
        planetsData[name] = body;
      }
    });

    loadPlanet("earth");
  } catch (error) {
    console.error("Error fetching planet data:", error);
    loadPlanet("earth");
  }
}

function loadPlanet(planetName) {
  const data = planetsData[planetName];
  const color = planetColors[planetName];

  document.getElementById('planet-name').textContent = planetName.toUpperCase();
  document.getElementById('planet-desc').textContent = descriptions[planetName];
  document.getElementById('source-link').href = `https://en.wikipedia.org/wiki/${planetName}`;

  if (data) {
    document.getElementById('rotation').textContent = Math.abs(data.sideralRotation).toFixed(2) + " HRS";
    document.getElementById('revolution').textContent = Number(data.sideralOrbit).toFixed(2) + " DAYS";
    document.getElementById('radius').textContent = Number(data.meanRadius).toLocaleString() + " KM";
    document.getElementById('temperature').textContent = Number(data.avgTemp - 273.15).toFixed(1) + "°C";
  } else {

    document.getElementById('rotation').textContent = "-- HRS";
    document.getElementById('revolution').textContent = "-- DAYS";
    document.getElementById('radius').textContent = "-- KM";
    document.getElementById('temperature').textContent = "--°C";
  }

  const visual = document.getElementById('planet-visual');
  visual.className = `w-48 h-48 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full relative flex items-center justify-center planet-${planetName}`;


  const activeBtn = document.querySelector('button.bg-\\[\\#419EBB\\]');
  if (activeBtn) {
    activeBtn.style.backgroundColor = color;
    activeBtn.style.borderColor = color;
  }


  document.querySelectorAll('nav li').forEach(li => {
    li.style.borderTopColor = 'transparent';
    li.style.color = '#838391';

    if (li.textContent.toLowerCase() === planetName) {
      li.style.borderTopColor = color;
      li.style.color = '#ffffff';
    }
  });
}

fetchPlanets();



