/* Moments Viajes - JS mínimo (sin dependencias, sin cookies ni almacenamiento). */
(function () {
  "use strict";

  // Único punto donde se define el email de contacto. PENDIENTE DE CONFIRMAR.
  var CONTACT_EMAIL = "hola@momentsviajes.com";

  var root = document.documentElement;
  root.classList.add("js");

  // Menú móvil accesible
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  // Aparición suave al hacer scroll
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".step, .card, .polaroid-item, .split__media, .faq__item");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  // Formulario de contacto: compone un mailto:
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var missing = [];
      ["nombre", "mensaje"].forEach(function (n) {
        var empty = !f[n].value.trim();
        f[n].setAttribute("aria-invalid", empty ? "true" : "false");
        if (empty) missing.push(n);
      });
      status.classList.toggle("is-error", missing.length > 0);
      if (missing.length) {
        status.textContent = "Por favor, completa tu nombre y el mensaje.";
        f[missing[0]].focus();
        return;
      }
      var lines = [
        "Nombre: " + f.nombre.value.trim(),
        "Destino: " + (f.destino.value.trim() || "-"),
        "Fechas aproximadas: " + (f.fechas.value.trim() || "-"),
        "Nº de viajeros: " + (f.viajeros.value.trim() || "-"),
        "",
        f.mensaje.value.trim()
      ];
      var subject = "Quiero planificar un viaje" + (f.destino.value.trim() ? " a " + f.destino.value.trim() : "");
      var href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      status.textContent = "Abriendo tu programa de correo. Si no se abre, escríbenos por Instagram.";
      window.location.href = href;
    });
  }
})();
