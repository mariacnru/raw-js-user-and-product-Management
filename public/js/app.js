const data = {
  users: [
    {
      id: 1,
      name: "پیمان احمدی",
      username: "peyman",
      email: "peyman@gmail.com",
      password: "peyman1212",
    },
    {
      id: 2,
      name: "سارا محمدی",
      username: "sara",
      email: "sara@gmail.com",
      password: "sara1234",
    },
    {
      id: 3,
      name: "علی رضایی",
      username: "ali",
      email: "ali@gmail.com",
      password: "ali4321",
    },
    {
      id: 4,
      name: "نگین مرادی",
      username: "negin",
      email: "negin@gmail.com",
      password: "negin2020",
    },
    {
      id: 5,
      name: "رضا صادقی",
      username: "reza",
      email: "reza@gmail.com",
      password: "reza2021",
    },
    {
      id: 6,
      name: "مریم اکبری",
      username: "maryam",
      email: "maryam@gmail.com",
      password: "maryam2022",
    },
    {
      id: 7,
      name: "حسین موسوی",
      username: "hossein",
      email: "hossein@gmail.com",
      password: "hossein2023",
    },
    {
      id: 8,
      name: "مهسا کریمی",
      username: "mahsa",
      email: "mahsa@gmail.com",
      password: "mahsa2024",
    },
    {
      id: 9,
      name: "امیر نادری",
      username: "amir",
      email: "amir@gmail.com",
      password: "amir2025",
    },
    {
      id: 10,
      name: "زهرا احمدی",
      username: "zahra",
      email: "zahra@gmail.com",
      password: "zahra2026",
    },
  ],

  products: [
    {
      id: 1,
      title: "کفش ورزشی",
      price: 2000000,
      slug: "nike-sport-shoe",
    },
    {
      id: 2,
      title: "کفش رسمی مردانه",
      price: 2500000,
      slug: "mens-formal-shoe",
    },
    { id: 3, title: "پیراهن مردانه", price: 800000, slug: "mens-shirt" },
    { id: 4, title: "شلوار جین", price: 1200000, slug: "jeans-pants" },
    { id: 5, title: "تی‌شرت ساده", price: 500000, slug: "plain-tshirt" },
    {
      id: 6,
      title: "کاپشن زمستانی",
      price: 3500000,
      slug: "winter-jacket",
    },
    { id: 7, title: "مانتو زنانه", price: 2200000, slug: "womens-manto" },
    { id: 8, title: "شال و روسری", price: 400000, slug: "scarf-shawl" },
    {
      id: 9,
      title: "کفش اسپرت زنانه",
      price: 1800000,
      slug: "womens-sport-shoe",
    },
    {
      id: 10,
      title: "کیف دستی چرمی",
      price: 2700000,
      slug: "leather-handbag",
    },
    {
      id: 11,
      title: "گوشی موبایل سامسونگ A55",
      price: 18500000,
      slug: "samsung-a55",
    },
    {
      id: 12,
      title: "گوشی آیفون 15",
      price: 68000000,
      slug: "iphone-15",
    },
    {
      id: 13,
      title: "گوشی شیائومی Redmi Note 13",
      price: 15000000,
      slug: "redmi-note-13",
    },
    {
      id: 14,
      title: "لپ‌تاپ ایسوس VivoBook",
      price: 32000000,
      slug: "asus-vivobook",
    },
    {
      id: 15,
      title: "لپ‌تاپ لنوو ThinkPad",
      price: 40000000,
      slug: "lenovo-thinkpad",
    },
    {
      id: 16,
      title: "لپ‌تاپ مک‌بوک پرو",
      price: 78000000,
      slug: "macbook-pro",
    },
    {
      id: 17,
      title: "تبلت سامسونگ Tab S9",
      price: 35000000,
      slug: "samsung-tab-s9",
    },
    {
      id: 18,
      title: "ساعت هوشمند اپل",
      price: 18000000,
      slug: "apple-watch",
    },
    {
      id: 19,
      title: "ساعت هوشمند شیائومی",
      price: 6000000,
      slug: "xiaomi-watch",
    },
    {
      id: 20,
      title: "تلویزیون LG 55 اینچ",
      price: 42000000,
      slug: "lg-55-tv",
    },
    {
      id: 21,
      title: "تلویزیون سامسونگ 65 اینچ",
      price: 55000000,
      slug: "samsung-65-tv",
    },
    {
      id: 22,
      title: "کنسول پلی‌استیشن 5",
      price: 32000000,
      slug: "playstation-5",
    },
    {
      id: 23,
      title: "کنسول Xbox Series X",
      price: 31000000,
      slug: "xbox-series-x",
    },
    {
      id: 24,
      title: "دوربین عکاسی کانن",
      price: 45000000,
      slug: "canon-camera",
    },
    {
      id: 25,
      title: "دوربین نیکون",
      price: 47000000,
      slug: "nikon-camera",
    },
    {
      id: 26,
      title: "مایکروویو سامسونگ",
      price: 12000000,
      slug: "samsung-microwave",
    },
    {
      id: 27,
      title: "ماشین لباسشویی ال‌جی",
      price: 28000000,
      slug: "lg-washing-machine",
    },
    {
      id: 28,
      title: "یخچال سامسونگ",
      price: 60000000,
      slug: "samsung-fridge",
    },
    {
      id: 29,
      title: "جاروبرقی فیلیپس",
      price: 8000000,
      slug: "philips-vacuum",
    },
    {
      id: 30,
      title: "اتو بخار بوش",
      price: 5000000,
      slug: "bosch-steam-iron",
    },
    {
      id: 31,
      title: "کتانی نایک",
      price: 3000000,
      slug: "nike-sneakers",
    },
    {
      id: 32,
      title: "کتانی آدیداس",
      price: 2800000,
      slug: "adidas-sneakers",
    },
    { id: 33, title: "دمپایی راحتی", price: 200000, slug: "slippers" },
    {
      id: 34,
      title: "کفش کوهنوردی",
      price: 4500000,
      slug: "hiking-shoes",
    },
    {
      id: 35,
      title: "دوچرخه کوهستان",
      price: 15000000,
      slug: "mountain-bike",
    },
    { id: 36, title: "دوچرخه شهری", price: 12000000, slug: "city-bike" },
    { id: 37, title: "اسکیت برد", price: 4000000, slug: "skateboard" },
    {
      id: 38,
      title: "کیبورد گیمینگ",
      price: 2500000,
      slug: "gaming-keyboard",
    },
    {
      id: 39,
      title: "ماوس گیمینگ",
      price: 1800000,
      slug: "gaming-mouse",
    },
    {
      id: 40,
      title: "مانیتور 27 اینچ",
      price: 12000000,
      slug: "27inch-monitor",
    },
    {
      id: 41,
      title: "مانیتور 32 اینچ",
      price: 17000000,
      slug: "32inch-monitor",
    },
    { id: 42, title: "پرینتر HP", price: 6000000, slug: "hp-printer" },
    {
      id: 43,
      title: "پرینتر کانن",
      price: 7500000,
      slug: "canon-printer",
    },
    {
      id: 44,
      title: "هدست گیمینگ",
      price: 3500000,
      slug: "gaming-headset",
    },
    {
      id: 45,
      title: "اسپیکر بلوتوثی JBL",
      price: 5000000,
      slug: "jbl-speaker",
    },
    {
      id: 46,
      title: "ایرفون بی‌سیم",
      price: 2200000,
      slug: "wireless-earbuds",
    },
    {
      id: 47,
      title: "هارد اکسترنال 1 ترابایت",
      price: 2800000,
      slug: "external-hdd-1tb",
    },
    {
      id: 48,
      title: "فلش مموری 64 گیگ",
      price: 600000,
      slug: "flash-64gb",
    },
    {
      id: 49,
      title: "کت چرمی مردانه",
      price: 4200000,
      slug: "mens-leather-jacket",
    },
    {
      id: 50,
      title: "عینک آفتابی RayBan",
      price: 3500000,
      slug: "rayban-sunglasses",
    },
  ],
};

function toggleTheme() {
  const html = document.querySelector("html");
  const icon = themeButton.querySelector("i");

  html.classList.toggle("dark"); // کلاس dark-theme روی body

  if (html.classList.contains("dark")) {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    localStorage.setItem("theme", "light");
  }
}

function loadThemeFromLocalStoreg() {
  let savedTheme = localStorage.getItem("theme");
  let html = document.querySelector("html");
  let icon = themeButton.querySelector("i");

  if (savedTheme === "dark") {
    html.classList.add("dark");
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  } else {
    html.classList.remove("dark");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadThemeFromLocalStoreg();
});
