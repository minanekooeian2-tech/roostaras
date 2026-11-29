const villages = [
  "بیشه‌زرد",
  "چاهدولت",
  "رحیم‌آباد",
  "نصیرآباد",
  "میانشهر"
];

function loadPlaces() {
  const places = document.querySelectorAll(".place");

  places.forEach(select => {
    villages.forEach(village => {
      const option = document.createElement("option");
      option.value = village;
      option.textContent = village;
      select.appendChild(option);
    });
  });
}

function requestTaxi() {
  const origin = document.getElementById("origin").value;
  const destination = document.getElementById("destination").value;

  if (!origin || !destination) {
    alert("لطفاً مبدأ و مقصد را انتخاب کنید");
    return;
  }

  if (origin === destination) {
    alert("مبدأ و مقصد نمی‌توانند یکسان باشند");
    return;
  }

  alert("درخواست شما ثبت آزمایشی شد. روستارَس همراه شماست!");
}

document.addEventListener("DOMContentLoaded", loadPlaces);