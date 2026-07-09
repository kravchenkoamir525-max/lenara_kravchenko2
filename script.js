// ==============================
// THEME
// ==============================

const themeBtn = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );

});

// ==============================
// BACK TO TOP
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==============================
// HEADER SHADOW
// ==============================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";

    } else {

        header.style.boxShadow = "none";

    }

});

// ==============================
// SCROLL ANIMATION
// ==============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show-section");

        }

    });

}, {

    threshold: .2

});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("hidden-section");

    observer.observe(section);

});

// ==============================
// SMOOTH NAVIGATION
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const id = this.getAttribute("href");

        const target = document.querySelector(id);

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ==============================
// FORM VALIDATION
// ==============================

const form = document.getElementById("contactForm");

const phone = document.getElementById("phone");

phone.addEventListener("input", () => {

    phone.value = phone.value.replace(/[^\d+]/g, "");

});

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const tel = phone.value.trim();

    const message = document.getElementById("message").value.trim();

    if (name.length < 2) {

        alert(t("alert_name"));

        return;

    }

    if (tel.length < 9) {

        alert(t("alert_phone"));

        return;

    }

    if (message.length < 5) {

        alert(t("alert_message"));

        return;

    }

    sendTelegram(name, tel, message);

});




// ==============================
// COLOR TEST
// ==============================

const colorData = {
  red: {
    title: "Красный",
    description: "Вы энергичный, смелый и уверенный человек. Любите быть лидером и быстро принимать решения.",
    plus: [
      "Лидерские качества",
      "Смелость",
      "Решительность",
      "Высокая энергия"
    ],
    minus: [
      "Вспыльчивость",
      "Нетерпеливость",
      "Стремление всё контролировать"
    ],
    advice: "Иногда полезно замедлиться и дать себе возможность отдохнуть."
  },

  blue: {
    title: "Синий",
    description: "Вы спокойный, надежный и рассудительный человек. Цените гармонию и доверие.",
    plus: [
      "Ответственность",
      "Честность",
      "Спокойствие",
      "Верность"
    ],
    minus: [
      "Закрытость",
      "Излишние переживания",
      "Осторожность"
    ],
    advice: "Не бойтесь чаще говорить о своих чувствах."
  },

  green: {
    title: "Зеленый",
    description: "Вы стремитесь к гармонии и стабильности. Любите помогать другим.",
    plus: [
      "Доброта",
      "Терпение",
      "Надежность",
      "Забота"
    ],
    minus: [
      "Боязнь перемен",
      "Уступчивость",
      "Обидчивость"
    ],
    advice: "Иногда перемены открывают новые возможности."
  },

  yellow: {
    title: "Желтый",
    description: "Вы позитивный, творческий и общительный человек.",
    plus: [
      "Оптимизм",
      "Креативность",
      "Легкость в общении",
      "Любознательность"
    ],
    minus: [
      "Рассеянность",
      "Непостоянство",
      "Импульсивность"
    ],
    advice: "Учитесь доводить начатое до конца."
  },

  purple: {
    title: "Фиолетовый",
    description: "Вы творческая и чувствительная личность с развитой интуицией.",
    plus: [
      "Воображение",
      "Интуиция",
      "Эмпатия",
      "Творчество"
    ],
    minus: [
      "Повышенная эмоциональность",
      "Мечтательность",
      "Замкнутость"
    ],
    advice: "Не забывайте уделять внимание реальным действиям, а не только мыслям."
  },

  black: {
    title: "Черный",
    description: "Вы независимый и сильный человек, ценящий личные границы.",
    plus: [
      "Самостоятельность",
      "Сила характера",
      "Уверенность"
    ],
    minus: [
      "Закрытость",
      "Недоверчивость",
      "Холодность"
    ],
    advice: "Иногда стоит позволять людям узнавать вас ближе."
  },

  white: {
    title: "Белый",
    description: "Вы стремитесь к порядку, честности и внутреннему спокойствию.",
    plus: [
      "Аккуратность",
      "Искренность",
      "Спокойствие"
    ],
    minus: [
      "Перфекционизм",
      "Высокие требования к себе",
      "Избегание конфликтов"
    ],
    advice: "Не стремитесь к идеалу во всём."
  },

  orange: {
    title: "Оранжевый",
    description: "Вы открытый, жизнерадостный и энергичный человек.",
    plus: [
      "Общительность",
      "Позитив",
      "Энергичность"
    ],
    minus: [
      "Нетерпеливость",
      "Эмоциональность",
      "Любовь к риску"
    ],
    advice: "Иногда полезно остановиться и всё спокойно обдумать."
  },

  pink: {
    title: "Розовый",
    description: "Вы романтичный, добрый и заботливый человек.",
    plus: [
      "Мягкость",
      "Доброта",
      "Сочувствие"
    ],
    minus: [
      "Ранимость",
      "Доверчивость",
      "Излишняя эмоциональность"
    ],
    advice: "Не забывайте заботиться и о себе."
  },

  brown: {
    title: "Коричневый",
    description: "Вы практичный, надежный и любите стабильность.",
    plus: [
      "Ответственность",
      "Практичность",
      "Надежность"
    ],
    minus: [
      "Консервативность",
      "Страх перемен",
      "Осторожность"
    ],
    advice: "Иногда стоит выходить из зоны комфорта."
  }
};

const colorButtons = document.querySelectorAll(".color-btn");
const colorResult = document.getElementById("color-result");

colorButtons.forEach(button => {
  button.addEventListener("click", () => {

    const color = colorData[button.dataset.color];

    colorResult.classList.add("active");

    colorResult.innerHTML = `
      <h2 class="result-heading">
        <span style="display:inline-block;width:16px;height:16px;border-radius:50%;background:${getComputedStyle(button).backgroundColor};box-shadow:0 0 0 2px rgba(0,0,0,.08);"></span>
        ${color.title}
      </h2>

      <p>${color.description}</p>

      <h3 class="result-heading"><svg class="svg-icon"><use href="#icon-check"></use></svg> Сильные стороны</h3>

      <ul>
        ${color.plus.map(item => `<li>${item}</li>`).join("")}
      </ul>

      <h3 class="result-heading"><svg class="svg-icon"><use href="#icon-alert"></use></svg> Что может мешать</h3>

      <ul>
        ${color.minus.map(item => `<li>${item}</li>`).join("")}
      </ul>

      <h3 class="result-heading"><svg class="svg-icon"><use href="#icon-leaf"></use></svg> Рекомендация</h3>

      <p>${color.advice}</p>
    `;

    colorResult.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  });
});

// ==============================
// MOOD TEST
// ==============================

const moodData = {
    happy: {
        icon: "icon-mood-calm",
        title: "Вы чувствуете спокойствие",
        text: "Сейчас ваше эмоциональное состояние достаточно стабильное. Это хороший момент, чтобы уделить время себе, своим целям и тому, что приносит радость.",
        advice: "Продолжайте поддерживать баланс между работой и отдыхом."
    },

    stress: {
        icon: "icon-mood-anxious",
        title: "Вы испытываете тревогу",
        text: "Тревожность знакома многим людям. Иногда она возникает как реакция на стресс или неопределенность. Если это состояние длится долго и мешает жить, стоит уделить ему внимание.",
        advice: "Попробуйте дыхательные упражнения, прогулку или разговор с близким человеком."
    },

    burnout: {
        icon: "icon-mood-tired",
        title: "Вы чувствуете усталость",
        text: "Возможно, ваш организм сигнализирует, что ему необходим отдых. Постоянная усталость может быть признаком эмоционального выгорания.",
        advice: "Разрешите себе восстановиться и не требуйте от себя невозможного."
    },

    sad: {
        icon: "icon-mood-sad",
        title: "Вам сейчас грустно",
        text: "Печаль — естественная эмоция. Важно не оставаться с ней наедине слишком долго и помнить, что поддержка всегда может быть рядом.",
        advice: "Позаботьтесь о себе сегодня и найдите занятие, которое приносит спокойствие."
    },

    angry: {
        icon: "icon-mood-angry",
        title: "Вы чувствуете раздражение",
        text: "Раздражение часто появляется, когда мы долго находимся в напряжении или игнорируем собственные потребности.",
        advice: "Попробуйте переключиться, сделать паузу и дать себе немного времени."
    }
};

const moodButtons = document.querySelectorAll(".mood");
const moodResult = document.getElementById("mood-result");

moodButtons.forEach(button => {

    button.addEventListener("click", () => {

        const mood = moodData[button.dataset.mood];

        moodResult.classList.add("active");

        moodResult.innerHTML = `

            <h2 class="result-heading">
                <svg class="svg-icon"><use href="#${mood.icon}"></use></svg>
                ${mood.title}
            </h2>

            <p style="margin:20px 0;">
                ${mood.text}
            </p>

            <div style="
                margin-top:20px;
                padding:18px;
                border-left:5px solid #9b7b59;
                background:#f8f6f2;
                border-radius:12px;
            ">

                <strong>Рекомендация</strong>

                <p style="margin-top:10px;">
                    ${mood.advice}
                </p>

            </div>

        `;


        moodResult.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    });

});

// ======================================
// TELEGRAM
// ======================================

const BOT_TOKEN = "8919265373:AAEWwXGi_aPwyclx3OUKIeBy-MZ7gG4Gnr0";
const CHAT_ID = "7199254470";

async function sendTelegram(name, phone, message) {

    const button = document.querySelector("#contactForm button");
    const oldText = button.textContent;

    button.disabled = true;
    button.textContent = t("sending");

    const text = `📩 Новая заявка с сайта

👤 Имя: ${name}
📞 Телефон: ${phone}

💬 Сообщение:
${message}

🕒 ${new Date().toLocaleString()}`;

    try {

        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text
            })
        });

        const data = await response.json();

        console.log(data);

        if (data.ok) {
            alert(t("success"));
            document.getElementById("contactForm").reset();
        } else {
            alert(data.description || t("error"));
        }

    } catch (error) {
        console.error(error);
        alert(t("network_error"));
    } finally {
        button.disabled = false;
        button.textContent = oldText;
    }
}


function t(key) {

    const lang = localStorage.getItem("language") || "ru";

    return translations[lang][key] || key;

}