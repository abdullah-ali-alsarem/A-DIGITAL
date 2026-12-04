// رقم واتساب A DIGITAL بالصيغة الدولية (اليمن 967 + الرقم بدون صفر)
const WHATSAPP_NUMBER = "967717050027";

// ===== قائمة الهاتف =====
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

function closeMenu() {
  navMenu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "☰";
}

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "✕" : "☰";
  });
  navMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });
}

// ===== أزرار الباقات: تعبئة الباقة تلقائياً في النموذج =====
document.querySelectorAll("[data-package]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const select = document.getElementById("package");
    if (select) select.value = btn.getAttribute("data-package");
  });
});

// ===== إرسال الطلب إلى واتساب =====
const form = document.getElementById("contactForm");
const errorBox = document.getElementById("formError");

function showError(text) {
  errorBox.textContent = text;
  errorBox.hidden = false;
}

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    errorBox.hidden = true;

    const name = document.getElementById("name").value.trim();
    const service = document.getElementById("service").value;
    const pack = document.getElementById("package").value;
    const details = document.getElementById("message").value.trim();

    if (!name) return showError("يرجى كتابة الاسم.");
    if (!service) return showError("يرجى اختيار الخدمة المطلوبة.");
    if (!details) return showError("يرجى كتابة تفاصيل الطلب.");

    let text =
      "مرحباً A DIGITAL، لدي طلب خدمة جديد 👋\n\n" +
      "👤 الاسم: " + name + "\n" +
      "🛠️ الخدمة: " + service + "\n";
    if (pack) text += "📦 الباقة: " + pack + "\n";
    text += "📝 التفاصيل: " + details;

    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);

    // على الهاتف يفتح تطبيق واتساب، وعلى الكمبيوتر يفتح واتساب ويب في تبويب جديد
    const win = window.open(url, "_blank", "noopener");
    if (!win) window.location.href = url;
  });
}

// ===== ظهور العناصر عند التمرير =====
const revealEls = document.querySelectorAll(".service-card, .package-card, .steps li, .work-card, .stat, .values li");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
}

// ===== السنة الحالية =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
