
let requests = JSON.parse(localStorage.getItem("roostaras_requests") || "[]");
let drivers = JSON.parse(localStorage.getItem("roostaras_drivers") || "[]");

function saveData() {
  localStorage.setItem("roostaras_requests", JSON.stringify(requests));
  localStorage.setItem("roostaras_drivers", JSON.stringify(drivers));
}

function showPage(page) {
  document.querySelectorAll(".page").forEach(section => {
    section.hidden = true;
  });
  document.getElementById(page).hidden = false;

  if (page === "admin") renderAdmin();
  if (page === "driver") renderDriver();
}

document.getElementById("passengerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const request = {
    id: Date.now(),
    name: document.getElementById("passengerName").value.trim(),
    phone: document.getElementById("passengerPhone").value.trim(),
    origin: document.getElementById("origin").value,
    destination: document.getElementById("destination").value.trim(),
    departure: document.getElementById("departure").value,
    payment: document.getElementById("payment").value,
    status: "در انتظار راننده",
    completed: false
  };

  requests.push(request);
  saveData();

  document.getElementById("passengerMessage").textContent =
    "درخواست شما ثبت شد. کد پیگیری: " + request.id;

  this.reset();
});

document.getElementById("driverForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const driver = {
    id: Date.now(),
    name: document.getElementById("driverName").value.trim(),
    phone: document.getElementById("driverPhone").value.trim(),
    car: document.getElementById("car").value.trim(),
    plate: document.getElementById("plate").value.trim(),
    license: document.getElementById("license").value,
    status: "در انتظار تأیید مدیریت"
  };

  drivers.push(driver);
  saveData();

  alert("اطلاعات راننده ثبت شد.");
  this.reset();
});

function renderAdmin() {
  document.getElementById("requestCount").textContent = requests.length;
  document.getElementById("driverCount").textContent = drivers.length;
  document.getElementById("completedCount").textContent =
    requests.filter(r => r.completed).length;

  document.getElementById("adminRequests").innerHTML =
    requests.map(r => `
      <article class="item">
        <b>${escapeHTML(r.name)}</b>
        <p>${escapeHTML(r.origin)} ← ${escapeHTML(r.destination)}</p>
        <p>${escapeHTML(r.departure)} | ${r.payment === "cash" ? "نقدی" : "آنلاین"}</p>
        <p>وضعیت: ${escapeHTML(r.status)}</p>
        <button onclick="completeTrip(${r.id})">تکمیل سفر</button>
      </article>
    `).join("") || "درخواستی ثبت نشده است.";

  document.getElementById("adminDrivers").innerHTML =
    drivers.map(d => `
      <article class="item">
        <b>${escapeHTML(d.name)}</b>
        <p>${escapeHTML(d.phone)} | ${escapeHTML(d.car)}</p>
        <p>${escapeHTML(d.plate)} | ${escapeHTML(d.status)}</p>
      </article>
    `).join("") || "راننده‌ای ثبت نشده است.";
}

function renderDriver() {
  const container = document.getElementById("driverRequests");

  container.innerHTML = requests.filter(r => !r.completed).map(r => `
    <article class="item">
      <b>درخواست سفر</b>
      <p>مبدأ: ${escapeHTML(r.origin)}</p>
      <p>مقصد: ${escapeHTML(r.destination)}</p>
      <p>ساعت: ${escapeHTML(r.departure)}</p>
      <p>وضعیت: ${escapeHTML(r.status)}</p>
    </article>
  `).join("") || "درخواستی وجود ندارد.";
}

function completeTrip(id) {
  const request = requests.find(r => r.id === id);
  if (!request) return;

  request.completed = true;
  request.status = "سفر تکمیل شد";
  saveData();
  renderAdmin();
  renderDriver();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

renderAdmin();

const CACHE_NAME = "roostaras-v1";

const FILES_TO_CACHE = [
  "/roostaras/",
  "/roostaras/index.html",
  "/roostaras/manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(FILES_TO_CACHE)
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request)
    )
  );
});


const CACHE_NAME = "roostaras-v2";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
