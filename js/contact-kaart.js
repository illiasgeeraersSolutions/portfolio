const kaart = L.map("kaart").setView([51.193814816021415, 4.4866748626751685], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// mijn eigen icoon
const logo = L.icon({
    iconUrl: "afbeeldingen/logo-marker.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.marker([51.193814816021415, 4.4866748626751685], {
    icon: logo,
    alt: "Mijn locatie",
    title: "Mijn locatie"
})
    .addTo(kaart)
    .bindPopup("Mijn locatie");