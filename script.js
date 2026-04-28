let map;
let markers = [];

// DARK MODE
function toggleDarkMode() {
document.body.classList.toggle("dark");
}

// LOGIN
function login() {
let name = document.getElementById("username").value;
if (!name) return alert("Enter name");

localStorage.setItem("user", name);
document.getElementById("loginScreen").style.display = "none";
document.getElementById("app").style.display = "block";
document.getElementById("userDisplay").innerHTML = name;
}

// AUTO LOGIN + SERVICE WORKER
window.onload = function() {

let user = localStorage.getItem("user");

if (user) {
document.getElementById("loginScreen").style.display = "none";
document.getElementById("app").style.display = "block";
document.getElementById("userDisplay").innerHTML = user;
}

if ("serviceWorker" in navigator) {
navigator.serviceWorker.register("service-worker.js");
}
}

// LOGOUT
function logout() {
localStorage.removeItem("user");
location.reload();
}

// NAVIGATION
function showSection(sec) {
document.getElementById("map").style.display = sec === "map" ? "block" : "none";
document.getElementById("helpSection").style.display = sec === "help" ? "block" : "none";
document.getElementById("profileSection").style.display = sec === "profile" ? "block" : "none";
}

// ICONS
function getIcon(type) {
let url = "https://cdn-icons-png.flaticon.com/512/565/565547.png";

if (type === "Medical Aid") url = "https://cdn-icons-png.flaticon.com/512/2967/2967350.png";
if (type === "Police") url = "https://cdn-icons-png.flaticon.com/512/3062/3062634.png";
if (type === "Fire") url = "https://cdn-icons-png.flaticon.com/512/482/482529.png";

return L.icon({ iconUrl: url, iconSize: [32,32] });
}

// MAP
function initMap(lat, lng, type) {

if (!map) {
map = L.map('map').setView([lat, lng], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
} else {
map.setView([lat, lng], 13);
markers.forEach(m => map.removeLayer(m));
markers = [];
}

let userMarker = L.marker([lat, lng], {icon:getIcon(type)}).addTo(map);
markers.push(userMarker);

addHelpCenters(lat, lng, type);
}

// HELP CENTERS
function addHelpCenters(lat, lng, type) {

let centers = [
{ name:"Service 1", lat:lat+0.01, lng:lng+0.01 },
{ name:"Service 2", lat:lat-0.01, lng:lng-0.01 }
];

const list = document.getElementById("helpList");
list.innerHTML = "";

centers.forEach(c => {

let m = L.marker([c.lat, c.lng], {icon:getIcon(type)}).addTo(map);
markers.push(m);

let li = document.createElement("li");
li.innerHTML = c.name;
list.appendChild(li);

});
}

// AMBULANCE
function animateAmbulance(lat, lng) {

let marker = L.marker([lat+0.05, lng+0.05]).addTo(map);

let i=0;
let interval = setInterval(()=>{
marker.setLatLng([lat+0.05-i*0.001, lng+0.05-i*0.001]);
i++;
if(i>50) clearInterval(interval);
},100);
}

// ALERT
function sendAlert() {

updateStatus("Detecting location...");

navigator.geolocation.getCurrentPosition(pos=>{

let lat = pos.coords.latitude;
let lng = pos.coords.longitude;
let type = document.getElementById("emergencyType").value;

updateStatus(type + " Alert Sent!");

initMap(lat, lng, type);
animateAmbulance(lat, lng);

});
}

// STATUS
function updateStatus(msg) {
document.getElementById("status").innerHTML = "Status: " + msg;
}