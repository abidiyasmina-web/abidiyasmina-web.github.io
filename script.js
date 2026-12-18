document.addEventListener("DOMContentLoaded", () => {
  // Menu burger (mobile)
  document.querySelectorAll(".navbar-burger").forEach((burger) => {
    burger.addEventListener("click", () => {
      const cible = document.getElementById(burger.dataset.target);
      burger.classList.toggle("is-active");
      cible.classList.toggle("is-active");
    });
  });

  // Fermer le menu mobile après un clic sur un lien
  document.querySelectorAll(".navbar-menu a.navbar-item").forEach((lien) => {
    lien.addEventListener("click", () => {
      document.querySelectorAll(".navbar-burger, .navbar-menu").forEach((el) =>
        el.classList.remove("is-active")
      );
    });
  });

  // Modal de devis (uniquement sur services.html)
  const modal = document.getElementById("modalDevis");
  if (!modal) return;

  const champService = document.getElementById("champService");
  const message = document.getElementById("messageSucces");
  const formulaire = document.getElementById("formDevis");

  const ouvrir = (service) => {
    champService.value = service;
    message.classList.add("is-hidden");
    modal.classList.add("is-active");
  };

  const fermer = () => modal.classList.remove("is-active");

  document.querySelectorAll(".js-open-modal").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      ouvrir(el.dataset.service);
    });
  });

  document.querySelectorAll(".js-close-modal, .modal-background").forEach((el) => {
    el.addEventListener("click", fermer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fermer();
  });

  formulaire.addEventListener("submit", (e) => {
    e.preventDefault();
    message.classList.remove("is-hidden");
    formulaire.reset();
    setTimeout(fermer, 2000);
  });
});