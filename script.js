"use strict";

// Personalize estas duas constantes.
const START_DATE = "2023-07-19";
const COUPLE_NAME = "Nós dois";

// A lista de bodas de namoro não é oficial. Edite ou amplie como preferir.
const BODAS_NAMORO = {
  1: "Bodas de Milagre",
  2: "Bodas de Dedo-de-moça",
  3: "Bodas de Cristal",
  4: "Bodas de Quartzo Azul",
  5: "Bodas de Paixão",
  6: "Bodas de Rosas",
  7: "Bodas de Tulipas",
  8: "Bodas de Flor de Jade",
  9: "Bodas de Orquídeas",
  10: "Bodas de Amor",
};

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const UPCOMING_COUNT = 4;

function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function normalizeDate(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toUtcDay(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

function differenceInDays(laterDate, earlierDate) {
  return Math.round((toUtcDay(laterDate) - toUtcDay(earlierDate)) / DAY_IN_MS);
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function addCalendarMonths(date, amount) {
  const targetMonth = date.getMonth() + amount;
  const targetYear = date.getFullYear() + Math.floor(targetMonth / 12);
  const normalizedMonth = ((targetMonth % 12) + 12) % 12;
  const targetDay = Math.min(
    date.getDate(),
    daysInMonth(targetYear, normalizedMonth)
  );

  return new Date(targetYear, normalizedMonth, targetDay);
}

function addCalendarYears(date, amount) {
  const targetYear = date.getFullYear() + amount;
  const targetDay = Math.min(
    date.getDate(),
    daysInMonth(targetYear, date.getMonth())
  );

  return new Date(targetYear, date.getMonth(), targetDay);
}

function calendarDifference(startDate, endDate) {
  let years = endDate.getFullYear() - startDate.getFullYear();
  let yearAnchor = addCalendarYears(startDate, years);

  if (yearAnchor > endDate) {
    years -= 1;
    yearAnchor = addCalendarYears(startDate, years);
  }

  let months =
    (endDate.getFullYear() - yearAnchor.getFullYear()) * 12 +
    endDate.getMonth() -
    yearAnchor.getMonth();
  let monthAnchor = addCalendarMonths(yearAnchor, months);

  if (monthAnchor > endDate) {
    months -= 1;
    monthAnchor = addCalendarMonths(yearAnchor, months);
  }

  return {
    years,
    months,
    days: differenceInDays(endDate, monthAnchor),
  };
}

function getAnniversaryDate(year, startDate) {
  const day = Math.min(
    startDate.getDate(),
    daysInMonth(year, startDate.getMonth())
  );
  return new Date(year, startDate.getMonth(), day);
}

function getBodaName(years) {
  return BODAS_NAMORO[years] || `${years}º aniversário de namoro`;
}

function getRelationshipData(referenceDate = new Date()) {
  const startDate = parseLocalDate(START_DATE);
  const today = normalizeDate(referenceDate);

  if (Number.isNaN(startDate.getTime())) {
    throw new Error("START_DATE precisa estar no formato AAAA-MM-DD.");
  }

  if (today < startDate) {
    throw new Error("START_DATE não pode estar no futuro.");
  }

  const isAnniversary =
    today.getMonth() === startDate.getMonth() &&
    today.getDate() === startDate.getDate();

  let nextAnniversary = getAnniversaryDate(today.getFullYear(), startDate);

  if (nextAnniversary < today) {
    nextAnniversary = getAnniversaryDate(today.getFullYear() + 1, startDate);
  }

  const completedYears = nextAnniversary.getFullYear() - startDate.getFullYear();
  const daysUntil = differenceInDays(nextAnniversary, today);
  const previousAnniversary = getAnniversaryDate(
    nextAnniversary.getFullYear() - 1,
    startDate
  );
  const anniversaryCycleLength = differenceInDays(
    nextAnniversary,
    previousAnniversary
  );
  const elapsedInCycle = differenceInDays(today, previousAnniversary);

  return {
    today,
    startDate,
    elapsed: calendarDifference(startDate, today),
    totalDays: differenceInDays(today, startDate),
    isAnniversary,
    nextAnniversary,
    completedYears,
    daysUntil,
    progress: Math.min(
      100,
      Math.max(0, (elapsedInCycle / anniversaryCycleLength) * 100)
    ),
  };
}

function pluralize(value, singular, plural) {
  return value === 1 ? singular : plural;
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function renderUpcomingAnniversaries(data) {
  const list = document.getElementById("upcoming-list");
  const firstYear = data.completedYears;

  list.replaceChildren();

  for (let index = 0; index < UPCOMING_COUNT; index += 1) {
    const anniversaryYears = firstYear + index;
    const anniversaryDate = getAnniversaryDate(
      data.startDate.getFullYear() + anniversaryYears,
      data.startDate
    );
    const item = document.createElement("li");
    const name = document.createElement("span");
    const meta = document.createElement("span");
    const years = document.createElement("span");
    const date = document.createElement("span");

    item.className = "timeline-item";
    item.style.setProperty("--index", index);

    if (index === 0 && data.isAnniversary) {
      item.classList.add("current");
    }

    name.className = "timeline-name";
    name.textContent = getBodaName(anniversaryYears);

    meta.className = "timeline-meta";
    years.textContent = `${anniversaryYears} ${pluralize(
      anniversaryYears,
      "ano",
      "anos"
    )}`;
    date.textContent = formatLongDate(anniversaryDate);

    meta.append(years, date);
    item.append(name, meta);
    list.append(item);
  }
}

function renderPage() {
  try {
    const data = getRelationshipData();
    const { years, months, days } = data.elapsed;
    const bodaName = getBodaName(data.completedYears);

    setText("couple-name", COUPLE_NAME);
    setText("footer-couple-name", COUPLE_NAME);
    setText("years-together", years.toLocaleString("pt-BR"));
    setText("months-together", months.toLocaleString("pt-BR"));
    setText("days-together", days.toLocaleString("pt-BR"));
    setText("years-label", pluralize(years, "ano", "anos"));
    setText("months-label", pluralize(months, "mês", "meses"));
    setText("days-label", pluralize(days, "dia", "dias"));
    setText("total-days", data.totalDays.toLocaleString("pt-BR"));
    setText("boda-name", bodaName);
    setText(
      "next-anniversary-date",
      formatLongDate(data.nextAnniversary)
    );
    setText(
      "anniversary-years",
      `${data.completedYears} ${pluralize(
        data.completedYears,
        "ano juntos",
        "anos juntos"
      )}`
    );
    setText("days-until", data.daysUntil.toLocaleString("pt-BR"));
    setText("countdown-label", pluralize(data.daysUntil, "dia", "dias"));

    const specialMessage = document.getElementById("special-message");
    const progress = document.getElementById("year-progress");

    if (data.isAnniversary) {
      setText("boda-status", "Hoje é o dia certo");
      setText(
        "boda-description",
        `Hoje completamos ${data.completedYears} ${pluralize(
          data.completedYears,
          "ano",
          "anos"
        )} juntos. É dia de celebrar a nossa história.`
      );
      setText("countdown-copy", "porque o nosso dia chegou");
      specialMessage.hidden = false;
    } else {
      setText("boda-status", "Próxima boda");
      setText(
        "boda-description",
        `Quando o próximo 19 de julho chegar, completaremos ${
          data.completedYears
        } ${pluralize(data.completedYears, "ano", "anos")} juntos.`
      );
      specialMessage.hidden = true;
    }

    requestAnimationFrame(() => {
      progress.style.width = `${data.progress.toFixed(2)}%`;
    });

    renderUpcomingAnniversaries(data);
  } catch (error) {
    console.error(error);
    setText("boda-name", "Não foi possível calcular nossas datas.");
    setText(
      "boda-description",
      "Confira a constante START_DATE no início do arquivo script.js."
    );
  }
}

document.addEventListener("DOMContentLoaded", renderPage);
