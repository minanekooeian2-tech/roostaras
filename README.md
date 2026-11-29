<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>روستارَس</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
<h1>🚕 روستارَس</h1>
<p>همراه مطمئن سفرهای روستایی و شهری</p>
</header>
<main class="container">
<section class="card">
<h2>درخواست تاکسی</h2>
<label for="origin">مبدأ سفر</label>
<select id="origin" class="place">
<option value="">انتخاب مبدأ</option>
</select>
<label for="destination">مقصد سفر</label>
<select id="destination" class="place">
<option value="">انتخاب مقصد</option>
</select>
<button onclick="requestTaxi()">درخواست خودرو</button>
</section>
<section class="card">
<h2>محدوده خدمات</h2>
<p>بیشه‌زرد، چاهدولت، رحیم‌آباد، نصیرآباد و میانشهر</p>
<p>شهرهای اطراف و مسیرهای بین‌شهری</p>
</section>
<section class="card">
<h2>ساعات فعالیت</h2>
<p>هر روز از ساعت ۶ صبح تا ۱۲ شب</p>
</section>
</main>
<footer>روستارَس | سفر آسان و مطمئن</footer>
<script src="app.js"></script>
</body>
</html>