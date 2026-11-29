const taxiForm = document.getElementById("taxiForm");
const message = document.getElementById("message");

taxiForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const origin = document.getElementById("origin").value;
    const destination = document.getElementById("destination").value.trim();
    const time = document.getElementById("time").value;
    const payment = document.getElementById("payment").value;

    if (!/^09\d{9}$/.test(phone)) {
        message.textContent = "شماره موبایل معتبر وارد کنید.";
        return;
    }

    if (!name || !origin || !destination || !time || !payment) {
        message.textContent = "لطفاً تمام اطلاعات را تکمیل کنید.";
        return;
    }

    if (time < "06:00" || time > "23:59") {
        message.textContent = "ساعت فعالیت روستارس از ۶ صبح تا ۱۲ شب است.";
        return;
    }

    const request = {
        name,
        phone,
        origin,
        destination,
        time,
        payment,
        date: new Date().toLocaleDateString("fa-IR")
    };

    console.log("درخواست سفر:", request);

    message.textContent = "اطلاعات درخواست شما ثبت شد. برای ارسال به راننده، سامانه باید به سرور متصل شود.";

    taxiForm.reset();
});