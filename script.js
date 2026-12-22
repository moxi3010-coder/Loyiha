const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

// Mobil menyuni ochish va yopish
burger.addEventListener("click", function () {
  const isOpen = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", isOpen);
});

// Havola bosilganda menyu yopiladi va faol bo‘lim belgilanadi
// (silliq aylantirish CSS dagi scroll-behavior orqali ishlaydi)
const links = menu.querySelectorAll("a");
links.forEach(function (link) {
  link.addEventListener("click", function () {
    links.forEach(function (item) { item.classList.remove("active"); });
    link.classList.add("active");
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", false);
  });
});

// Hali to‘ldirilmagan ijtimoiy tarmoq havolalari
document.querySelectorAll("[data-empty]").forEach(function (link) {
  link.addEventListener("click", function (event) {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Havola hali qo‘shilmagan.");
    }
  });
});

// Loyiha tugmalari: data-link ichiga loyiha manzilini yozing
document.querySelectorAll("[data-link]").forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.dataset.link) {
      window.open(button.dataset.link, "_blank");
    } else {
      alert("Bu namunaviy loyiha. Havola hali qo‘shilmagan.");
    }
  });
});

// Formani tekshirish
const form = document.getElementById("form");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^\S+@\S+\.\S+$/;

  result.className = "error";
  if (name.length < 2) {
    result.textContent = "Ismingizni kiriting (kamida 2 ta harf).";
  } else if (!emailPattern.test(email)) {
    result.textContent = "Email manzilini to‘g‘ri kiriting.";
  } else if (message.length < 10) {
    result.textContent = "Xabar kamida 10 ta belgidan iborat bo‘lsin.";
  } else {
    // Backend yo‘q, shuning uchun xabar yuborilmaydi
    result.className = "info-msg";
    result.textContent = "Ma’lumotlar to‘g‘ri, lekin xabar yuborilmadi: server hali ulanmagan.";
  }
});

// Yuqoriga qaytish
document.getElementById("top").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Joriy yil
document.getElementById("year").textContent = new Date().getFullYear();
