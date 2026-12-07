document.addEventListener("DOMContentLoaded", () => {
  const shelterList = document.getElementById("shelter-list");
  const zoneFilter = document.getElementById("zone-filter");

  const SHELTERS = [
    { name: "Shivajinagar Municipal School Relief Camp", zone: "Central", address: "JM Road, Shivajinagar", capacity: "180 Beds Open", distance: "1.4 km" },
    { name: "Kothrud Civic Community Auditorium", zone: "West", address: "Paud Road, Kothrud", capacity: "240 Beds Open", distance: "2.1 km" },
    { name: "Viman Nagar Sports Complex Shelter", zone: "East", address: "Symbiosis Road, Viman Nagar", capacity: "150 Beds Open", distance: "3.5 km" }
  ];

  function renderShelters() {
    const z = zoneFilter.value;
    const items = SHELTERS.filter(s => z === "all" || s.zone === z);
    shelterList.innerHTML = items.map(s => `
      <article class="shelter-card">
        <div class="sh-top">
          <strong>${s.name}</strong>
          <span class="cap-pill">${s.capacity}</span>
        </div>
        <p>📍 ${s.address} (${s.zone} Zone)</p>
        <div class="sh-meta">✅ Food, Drinking Water &amp; Medical Aid • ${s.distance} away</div>
      </article>
    `).join("");
  }

  zoneFilter.addEventListener("change", renderShelters);
  renderShelters();
});