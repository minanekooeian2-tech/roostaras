
const villages = [
  "چاهدولت",
  "بیشه‌زرد",
  "رحیم‌آباد",
  "نصیرآباد",
  "میانشهر"
];

document.addEventListener("DOMContentLoaded", () => {
  const oldApp = document.querySelector("main") || document.body;

  document.body.innerHTML = `
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Tahoma, sans-serif;
        direction: rtl;
        background: #f3f7f4;
        color: #183b2b;
      }
      .app {
        max-width: 480px;
        margin: auto;
        padding: 22px;
      }
      .header {
        background: #176b45;
        color: white;
        padding: 28px 18px;
        border-radius: 18px;
        text-align: center;
      }
      .header h1 { margin: 0 0 10px; }
      .card {
        background: white;
        padding: 20px;
        margin-top: 18px;
        border-radius: 16px;
        box-shadow: 0 3px 12px #0000000c;
      }
      label {
        display: block;
        margin: 16px 0 8px;
        font-weight: bold;
      }
      input, select {
        width: 100%;
        padding: 14px;
        border: 1px solid #ccd8d0;
        border-radius: 10px;
        font-size: 15px;
        background: white;
      }
      button {
        width: 100%;
        margin-top: 20px;
        padding: 15px;
        border: 0;
        border-radius: 10px;
        background: #176b45;
        color: white;
        font-size: 17px;
        font-weight: bold;
      }
      .message {
        margin-top: 15px;
        padding: 12px;
        border-radius: 10px;
        line-height: 2;
      }
      .success { background: #e0f4e8; color: #176b45; }
      .error { background: #ffe8e8; color: #a12626; }
      .trip {
        border-bottom: 1px solid #eee;
        padding: 12px 0;
        line-height: 2;
      }
      small { color: #66756b; }
    </style>

    <div class="app">
      <div class="header">
        <h1>روستارَس 🚕</h1>
        <div>سامانه درخواست تاکسی روستایی</div>
        <p>سفر آسان، امن و در دسترس</p>
        <small style="color:white">فعالیت از ساعت ۶ صبح تا ۱۲ شب</small>
      </div>

      <div class="card">
        <h3>درخواست خودرو</h3>

        <form id="tripForm">
          <label>شماره تماس</label>
          <input id="phone" type="tel" inputmode="numeric"
            placeholder="شماره موبایل خود را وارد کنید"
            pattern="09[0-9]{9}" maxlength="11" required>

          <label>مبدأ سفر</label>
          <select id="origin" required>
            <option value="">انتخاب روستا</option>
            ${villages.map(v => `<option value="${v}">${v}</option>`).join("")}
          </select>

          <label>مقصد سفر</label>
          <select id="destination" required>
            <option value="">انتخاب مقصد</option>
            ${villages.map(v => `<option value="${v}">${v}</option>`).join("")}
          </select>

          <label>روش پرداخت</label>
          <select id="payment" required>
            <option value="نقدی">نقدی</option>
            <option value="آنلاین">آنلاین</option>
          </select>

          <button type="submit">ثبت درخواست سفر</button>
        </form>

        <div id="message" aria-live="polite"></div>
      </div>

      <div class="card">
        <h3>درخواست‌های ثبت‌شده در این گوشی</h3>
        <div id="tripList">هنوز درخواستی ثبت نشده است.</div>
      </div>
    </div>
  `;

  const form = document.getElementById("tripForm");
  const message = document.getElementById("message");
  const tripList = document.getElementById("tripList");

  function getTrips() {
    try {
      return JSON.parse(localStorage.getItem("roostaras_trips") || "[]");
    } catch {
      return [];
    }
  }

  function showTrips() {
    const trips = getTrips();

    if (!trips.length) {
      tripList.textContent = "هنوز درخواستی ثبت نشده است.";
      return;
    }

    tripList.innerHTML = trips.map((trip, index) => `
      <div class="trip">
        <strong>سفر شماره ${index + 1}</strong><br>
        مبدأ: ${trip.origin}<br>
        مقصد: ${trip.destination}<br>
        پرداخت: ${trip.payment}<br>
        وضعیت: ${trip.status}<br>
        <small>${trip.date}</small>
      </div>
    `).join("");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const phone = document.getElementById("phone").value.trim();
    const origin = document.getElementById("origin").value;
    const destination = document.getElementById("destination").value;
    const payment = document.getElementById("payment").value;

    if (!/^09[0-9]{9}$/.test(phone)) {
      message.className = "message error";
      message.textContent = "شماره موبایل معتبر وارد کنید.";
      return;
    }

    if (!origin || !destination || origin === destination) {
      message.className = "message error";
      message.textContent = "مبدأ و مقصد باید متفاوت باشند.";
      return;
    }

    const trips = getTrips();

    trips.push({
      phone,
      origin,
      destination,
      payment,
      status: "در انتظار بررسی",
      date: new Date().toLocaleString("fa-IR")
    });

    try {
      localStorage.setItem("roostaras_trips", JSON.stringify(trips));
      message.className = "message success";
      message.textContent =
        "درخواست شما در این گوشی ذخیره شد. برای اعزام راننده هنوز اتصال آنلاین لازم است.";

      form.reset();
      showTrips();
    } catch {
      message.className = "message error";
      message.textContent = "ذخیره درخواست انجام نشد. فضای ذخیره‌سازی گوشی را بررسی کنید.";
    }
  });

  showTrips();
});

