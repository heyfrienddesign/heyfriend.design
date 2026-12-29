const CONTACT_EMAIL = "heyfrienddesign@gmail.com";

const PROJECTS = [
  { slug: "mesa", name: "Mesa", categories: "Logo Design, Visual Identity", filters: ["Branding"], image: "./images/mesa.png", alt: "Mesa homeowner Visa cards with a teal house mark and identity system" },
  { slug: "tent-studios", name: "Tent Studios", categories: "Logo Design", filters: ["Branding"], image: "./images/tent-studios.jpg", alt: "Tent Studios circular blade sign mounted on a brick storefront" },
  { slug: "abari-game-bar", name: "Abari Game Bar", categories: "Graphic Design", filters: ["Graphic Design"], image: "./images/abari-game-bar.png", alt: "Abari Game Bar 3 year anniversary gold emblem over an arcade floor" },
  { slug: "tender-cloth-co", name: "Tender Cloth Co.", categories: "Branding", filters: ["Branding"], image: "./images/tender-cloth-co.png", alt: "Tender Cloth Co. circular wordmark and TCC leaf monogram in navy" },
  { slug: "care", name: "Care", categories: "Visual Identity, Album Art", filters: ["Branding", "Graphic Design"], image: "./images/care.png", alt: "Care album art with purple drumsticks, plastic wrap, and a grainy black field" },
  { slug: "donut-homie", name: "Donut Homie", categories: "Branding", filters: ["Branding"], image: "./images/donut-homie.png", alt: "Donut Homie donut-shaped wordmark and repeating pattern in pink, orange, and navy" },
  { slug: "meiira", name: "Meiira", categories: "Logo Design, Screen Printing", filters: ["Branding", "Screen Printing"], image: "./images/meiira.png", alt: "Meiira Home Improvement Inc white tees with black chest and back prints" },
  { slug: "hey-friend", name: "Hey Friend", categories: "Branding, Screen Printing", filters: ["Branding", "Screen Printing"], image: "./images/hey-friend.png", alt: "Hey Friend cream tees with a red upside-down smile print against a beach backdrop" },
];

const SERVICE_LABELS = {
  "screen-printing": "Screen Printing / Merch",
  "live-popup": "Live Printing Pop-Up",
  branding: "Branding & Identity",
  "product-web": "Product / Web Design",
};

const state = {
  services: [],
  quantity: "",
  garments: [],
  artwork: "",
  eventDate: "",
  eventLocation: "",
  scope: "",
  timeline: "",
  budget: "",
  name: "",
  email: "",
  notes: "",
};

function $(selector, root = document) {
  return root.querySelector(selector);
}

function $all(selector, root = document) {
  return [...root.querySelectorAll(selector)];
}

function setPillState(button, on) {
  button.setAttribute("aria-pressed", on ? "true" : "false");
  button.classList.toggle("bg-ink", on);
  button.classList.toggle("text-paper", on);
  button.classList.toggle("bg-paper", !on);
}

function scrollToQuote() {
  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function requestQuote(services = []) {
  services.forEach((service) => {
    if (!state.services.includes(service)) state.services.push(service);
  });
  syncQuoteUI();
  hideConfirmation();
  scrollToQuote();
}

function syncQuoteUI() {
  $all("[data-service]").forEach((button) => {
    setPillState(button, state.services.includes(button.dataset.service));
  });
  $all("[data-single]").forEach((button) => {
    setPillState(button, state[button.dataset.single] === button.dataset.value);
  });
  $all("[data-garment]").forEach((button) => {
    setPillState(button, state.garments.includes(button.dataset.garment));
  });

  $("#print-fields").hidden = !state.services.includes("screen-printing");
  $("#popup-fields").hidden = !state.services.includes("live-popup");
  $("#design-fields").hidden = !(state.services.includes("branding") || state.services.includes("product-web"));
}

function formatSummary() {
  const lines = [
    "Hey Friend — free quote request",
    "",
    `Name: ${state.name}`,
    `Email: ${state.email}`,
    `Making: ${state.services.map((id) => SERVICE_LABELS[id]).join(", ")}`,
  ];

  if (state.services.includes("screen-printing")) {
    if (state.quantity) lines.push(`Quantity: ${state.quantity}`);
    if (state.garments.length) lines.push(`Garments: ${state.garments.join(", ")}`);
    if (state.artwork) lines.push(`Artwork: ${state.artwork}`);
  }
  if (state.services.includes("live-popup")) {
    if (state.eventDate) lines.push(`Event date: ${state.eventDate}`);
    if (state.eventLocation) lines.push(`Event city / venue: ${state.eventLocation}`);
  }
  if ((state.services.includes("branding") || state.services.includes("product-web")) && state.scope) {
    lines.push(`Scope: ${state.scope}`);
  }
  if (state.timeline) lines.push(`Timeline: ${state.timeline}`);
  if (state.budget) lines.push(`Budget: ${state.budget}`);
  if (state.notes) lines.push("", "Notes:", state.notes);
  lines.push("", "Sent from the Hey Friend quote builder.");
  return lines.join("\n");
}

function mailtoHref(summary) {
  const subject = `Free quote: ${state.services.map((id) => SERVICE_LABELS[id]).join(", ") || "Hey Friend project"}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
}

function showError(id, message) {
  const node = document.getElementById(id);
  if (!node) return;
  node.hidden = !message;
  node.textContent = message || "";
}

function validate() {
  const errors = {};
  if (!state.services.length) errors.services = "Pick at least one thing we should make.";
  if (!state.name.trim()) errors.name = "Add your name so we know who to write back to.";
  if (!state.email.trim()) errors.email = "Add an email so we can send the quote.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) errors.email = "That email does not look quite right.";
  return errors;
}

function hideConfirmation() {
  $("#quote-form").hidden = false;
  $("#quote-confirmation").hidden = true;
}

function showConfirmation(summary, href) {
  $("#quote-form").hidden = true;
  $("#quote-confirmation").hidden = false;
  $("#quote-summary").textContent = summary;
  $("#quote-mailto").setAttribute("href", href);
  $("#copy-summary").textContent = "Copy Summary";
  $("#quote-confirmation").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderWork(filter = "All") {
  const grid = $("#work-grid");
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.filters.includes(filter));
  grid.innerHTML = visible.map((project) => `
    <button type="button" class="group overflow-hidden border-2 border-ink bg-paper text-left print-shadow" data-project="${project.slug}">
      <div class="relative aspect-[4/3] overflow-hidden border-b-2 border-ink bg-paper-deep">
        <img src="${project.image}" alt="${project.alt}" class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
      </div>
      <div class="flex items-end justify-between gap-4 p-4">
        <div>
          <h3 class="text-xl font-semibold">${project.name}</h3>
          <p class="mt-1 text-sm text-ink-soft">${project.categories}</p>
        </div>
        <span class="text-xs font-semibold uppercase tracking-[0.14em]">Inspect</span>
      </div>
    </button>
  `).join("");
}

function openLightbox(slug) {
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return;
  $("#lightbox-title").textContent = project.name;
  $("#lightbox-categories").textContent = project.categories;
  $("#lightbox-image").src = project.image;
  $("#lightbox-image").alt = project.alt;
  $("#lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  $("#lightbox").hidden = true;
  document.body.style.overflow = "";
}

function setupMenu() {
  const button = $("#menu-button");
  const nav = $("#mobile-nav");
  button.addEventListener("click", () => {
    const open = nav.hidden;
    nav.hidden = !open;
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.textContent = open ? "Close" : "Menu";
  });
  $all("#mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.hidden = true;
      button.setAttribute("aria-expanded", "false");
      button.textContent = "Menu";
    });
  });
}

function setupWork() {
  renderWork();
  $all("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      $all("[data-filter]").forEach((item) => {
        const on = item === button;
        item.setAttribute("aria-selected", on ? "true" : "false");
        item.classList.toggle("bg-ink", on);
        item.classList.toggle("text-paper", on);
        item.classList.toggle("bg-paper", !on);
      });
      renderWork(button.dataset.filter);
    });
  });
  $("#work-grid").addEventListener("click", (event) => {
    const card = event.target.closest("[data-project]");
    if (card) openLightbox(card.dataset.project);
  });
  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox").addEventListener("click", (event) => {
    if (event.target.id === "lightbox") closeLightbox();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });
}

function setupQuote() {
  $all("[data-quote]").forEach((button) => {
    button.addEventListener("click", () => {
      const services = (button.dataset.quote || "").split(",").filter(Boolean);
      requestQuote(services);
      const nav = $("#mobile-nav");
      if (nav) nav.hidden = true;
    });
  });

  $all("[data-service]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.service;
      state.services = state.services.includes(id)
        ? state.services.filter((item) => item !== id)
        : [...state.services, id];
      showError("error-services", "");
      syncQuoteUI();
    });
  });

  $all("[data-single]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.single;
      state[key] = state[key] === button.dataset.value ? "" : button.dataset.value;
      syncQuoteUI();
    });
  });

  $all("[data-garment]").forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.garment;
      state.garments = state.garments.includes(value)
        ? state.garments.filter((item) => item !== value)
        : [...state.garments, value];
      syncQuoteUI();
    });
  });

  ["eventDate", "eventLocation", "name", "email", "notes"].forEach((key) => {
    const field = document.getElementById(key);
    field.addEventListener("input", () => {
      state[key] = field.value;
      if (key === "name" || key === "email") {
        showError(`error-${key}`, "");
        field.classList.remove("border-red");
        field.classList.add("border-ink");
        field.setAttribute("aria-invalid", "false");
      }
    });
  });

  $("#quote-form").addEventListener("submit", (event) => {
    event.preventDefault();
    state.name = $("#name").value;
    state.email = $("#email").value;
    state.notes = $("#notes").value;
    state.eventDate = $("#eventDate").value;
    state.eventLocation = $("#eventLocation").value;
    const errors = validate();
    showError("error-services", errors.services || "");
    showError("error-name", errors.name || "");
    showError("error-email", errors.email || "");
    $("#name").classList.toggle("border-red", Boolean(errors.name));
    $("#name").classList.toggle("border-ink", !errors.name);
    $("#email").classList.toggle("border-red", Boolean(errors.email));
    $("#email").classList.toggle("border-ink", !errors.email);
    $("#name").setAttribute("aria-invalid", errors.name ? "true" : "false");
    $("#email").setAttribute("aria-invalid", errors.email ? "true" : "false");

    if (errors.services) {
      $("#quote-services").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (errors.name) {
      $("#name").focus();
      return;
    }
    if (errors.email) {
      $("#email").focus();
      return;
    }

    const summary = formatSummary();
    showConfirmation(summary, mailtoHref(summary));
  });

  $("#copy-summary").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("#quote-summary").textContent);
      $("#copy-summary").textContent = "Copied";
    } catch {
      $("#copy-summary").textContent = "Copy Summary";
    }
  });

  $("#start-another").addEventListener("click", () => {
    Object.assign(state, {
      services: [],
      quantity: "",
      garments: [],
      artwork: "",
      eventDate: "",
      eventLocation: "",
      scope: "",
      timeline: "",
      budget: "",
      name: "",
      email: "",
      notes: "",
    });
    $("#quote-form").reset();
    syncQuoteUI();
    hideConfirmation();
    scrollToQuote();
  });

  syncQuoteUI();
}

setupMenu();
setupWork();
setupQuote();
