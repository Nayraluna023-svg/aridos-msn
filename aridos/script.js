const WHATSAPP_NUMBER = "5493510000000";
const DEFAULT_MESSAGE = "Hola, quiero solicitar una cotización de áridos para una obra en Córdoba.";

const whatsappUrl = (message = DEFAULT_MESSAGE) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  link.href = whatsappUrl();
  link.target = "_blank";
  link.rel = "noopener";
});

document.querySelectorAll("[data-product]").forEach((link) => {
  const product = link.dataset.product;
  link.href = whatsappUrl(`Hola, quiero consultar precio y entrega de ${product}.`);
  link.target = "_blank";
  link.rel = "noopener";
});

document.querySelectorAll(".product-card img").forEach((image) => {
  image.addEventListener("error", () => {
    console.warn(`No se pudo cargar la imagen de producto: ${image.getAttribute("src")}`);
    image.classList.add("is-missing");
    image.removeAttribute("alt");
  });
});

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  header.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-label", "Abrir menú");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: "0px 0px -40px 0px"
});

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const quoteForm = document.querySelector("[data-quote-form]");

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(quoteForm);
  const nombre = formData.get("nombre").trim();
  const telefono = formData.get("telefono").trim();
  const material = formData.get("material");
  const cantidad = formData.get("cantidad").trim();
  const localidad = formData.get("localidad").trim();
  const mensaje = formData.get("mensaje").trim();

  const text = [
    "Hola, quiero solicitar una cotización de áridos.",
    "",
    `Nombre: ${nombre}`,
    `Teléfono: ${telefono}`,
    `Material: ${material}`,
    `Cantidad estimada: ${cantidad}`,
    `Localidad de entrega: ${localidad}`,
    mensaje ? `Mensaje adicional: ${mensaje}` : ""
  ].filter(Boolean).join("\n");

  window.open(whatsappUrl(text), "_blank", "noopener");
});
