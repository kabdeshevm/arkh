const tagline = document.querySelector("[data-type-text]");

if (tagline) {
  const text = tagline.dataset.typeText || tagline.textContent.trim();
  tagline.textContent = "";

  Array.from(text).forEach((char, index) => {
    const span = document.createElement("span");
    span.style.setProperty("--i", index);
    span.textContent = char === " " ? "\u00a0" : char;
    tagline.append(span);
  });

  tagline.dataset.animated = "true";
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const parallaxItems = document.querySelectorAll("[data-parallax]");
let ticking = false;

function updateParallax() {
  const scrollY = window.scrollY || window.pageYOffset;

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax) || 0;
    item.style.setProperty("--parallax-y", `${Math.round(scrollY * speed)}px`);
  });

  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  },
  { passive: true }
);

updateParallax();

const scanner = document.querySelector("[data-scan]");

const scanData = {
  attention: {
    progress: "25%",
    title: "Сильный первый экран и ясный оффер",
    short: "Ваш клиент приходит, но не понимает, почему выбрать именно вас.",
    copy:
      "Ваш клиент должен за несколько секунд понять, какую проблему вы решаете, чем вы отличаетесь и почему стоит оставить заявку сейчас.",
    client: "Короткий ответ на вопрос: вы мне подходите?",
    action: "Упаковываем оффер, структуру страницы и первый сценарий заявки."
  },
  trust: {
    progress: "50%",
    title: "Доказательства вместо общих обещаний",
    short: "Интерес есть, но вашему клиенту не хватает уверенности перед обращением.",
    copy:
      "Мы усиливаем страницу аргументами, кейсами, визуальными доказательствами и понятным объяснением результата, чтобы сомнение не останавливало заявку.",
    client: "Понимает, за что платит и какой результат получит.",
    action: "Собираем доверительный блок, сценарий возражений и контент для принятия решения."
  },
  sales: {
    progress: "75%",
    title: "Заявка попадает в систему, а не в переписку",
    short: "Лиды приходят, но часть теряется между мессенджерами, менеджерами и таблицами.",
    copy:
      "Заявка должна сразу попадать в понятный маршрут: источник, статус, ответственный, следующий шаг и напоминание без ручного контроля.",
    client: "Получает быстрый ответ и не повторяет задачу несколько раз.",
    action: "Подключаем CRM, уведомления, статусы сделки и контроль следующего действия."
  },
  data: {
    progress: "100%",
    title: "Понятные цифры вместо ощущений",
    short: "Непонятно, какой канал приносит заявки и где именно проседает путь клиента.",
    copy:
      "Когда сайт, CRM и аналитика связаны, вы видите не просто посещения, а путь от первого касания до сделки и можете усиливать работающие действия.",
    client: "Проходит более точный путь, потому что бизнес видит реальные сигналы.",
    action: "Настраиваем события, источники, отчёты и точки контроля для решений по фактам."
  }
};

if (scanner) {
  const buttons = scanner.querySelectorAll("[data-scan-case]");
  const nodes = scanner.querySelectorAll("[data-scan-node]");
  const map = scanner.querySelector("[data-scan-map]");
  const title = scanner.querySelector("[data-scan-title]");
  const short = scanner.querySelector("[data-scan-short]");
  const copy = scanner.querySelector("[data-scan-copy]");
  const client = scanner.querySelector("[data-scan-client]");
  const action = scanner.querySelector("[data-scan-action]");

  function renderScan(value) {
    const current = scanData[value];

    buttons.forEach((button) => {
      const isActive = button.dataset.scanCase === value;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    nodes.forEach((node) => {
      node.classList.toggle("is-active", node.dataset.scanNode === value);
    });

    map.style.setProperty("--scan-progress", current.progress);
    title.textContent = current.title;
    short.textContent = current.short;
    copy.textContent = current.copy;
    client.textContent = current.client;
    action.textContent = current.action;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      renderScan(button.dataset.scanCase);
    });
  });

  renderScan("attention");
}

const compare = document.querySelector("[data-compare]");

if (compare) {
  const range = compare.querySelector(".compare-range");

  function updateCompare() {
    compare.style.setProperty("--pos", `${range.value}%`);
  }

  range.addEventListener("input", updateCompare);
  updateCompare();
}

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  const status = document.querySelector("[data-form-status]");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const task = String(formData.get("task") || "").trim();
    const subject = encodeURIComponent("Заявка ARKH Studio");
    const body = encodeURIComponent(`Имя: ${name}\nЗадача: ${task}`);

    status.textContent = name
      ? `${name}, задача собрана. Откроем письмо для отправки в ARKH.`
      : "Задача собрана. Откроем письмо для отправки в ARKH.";

    window.location.href = `mailto:hello@arkh.studio?subject=${subject}&body=${body}`;
  });
}
