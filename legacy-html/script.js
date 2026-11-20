"use strict";
// Mobile navigation
const menu = document.querySelector(".menu");
menu?.addEventListener("click", () => {
  const open = document.querySelector("nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelector("nav").classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
  }
});
// Homepage focus-area content
const slides = [
  [
    "Automate end-to-end conversations with <em>Septa AI.</em>",
    "From instant responses to automated end-to-end customer journeys, our AI solution helps your business deliver smarter and faster interactions across multiple channels.",
    "Explore Septa AI",
    "septa-ai.html",
  ],
  [
    "Great products start with <em>great partnerships.</em>",
    "We turn ideas into intelligent products that solve real problems, delight users, and drive growth, powered by smart strategy, thoughtful design, and AI-driven technology.",
    "Build with us",
    "product-development.html",
  ],
  [
    "Hiring designed to <em>fuel your vision.</em>",
    "Connecting you with top tech talent to fuel innovation and accelerate growth.",
    "Hire top tech talent",
    "talent-solutions.html",
  ],
];
document.querySelectorAll("[data-slide]").forEach((button) =>
  button.addEventListener("click", () => {
    const slide = slides[Number(button.dataset.slide)];
    document.querySelector("#hero-title").innerHTML = slide[0];
    document.querySelector("#hero-description").textContent = slide[1];
    const link = document.querySelector("#hero-primary");
    link.textContent = slide[2] + " ↗";
    link.href = slide[3];
    document
      .querySelectorAll("[data-slide]")
      .forEach((otherButton) =>
        otherButton.setAttribute(
          "aria-pressed",
          String(otherButton === button),
        ),
      );
  }),
);
// Case study category filters
document.querySelectorAll("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    document
      .querySelectorAll("[data-category]")
      .forEach(
        (card) =>
          (card.hidden =
            button.dataset.filter !== "All" &&
            card.dataset.category !== button.dataset.filter),
      );
    document
      .querySelectorAll("[data-filter]")
      .forEach((otherButton) =>
        otherButton.setAttribute(
          "aria-pressed",
          String(otherButton === button),
        ),
      );
  }),
);
// Contact form: prefill enquiries and download locally without sending data.
const form = document.querySelector("#enquiry-form");
if (form) {
  const params = new URLSearchParams(location.search),
    service = params.get("service");
  if (
    service &&
    Array.from(form.elements.service.options).some((o) => o.value === service)
  )
    form.elements.service.value = service;
  if (params.get("role"))
    form.elements.message.value =
      "I am interested in the " + params.get("role") + " role.";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      "SEPTA WEBSITE ENQUIRY",
      "",
      ...Array.from(data, ([key, value]) => key.toUpperCase() + ": " + value),
    ];
    const url = URL.createObjectURL(
      new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "septa-enquiry.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    document.querySelector("#form-status").textContent =
      "Your enquiry file is ready. It has not been sent to Septa.";
  });
}
