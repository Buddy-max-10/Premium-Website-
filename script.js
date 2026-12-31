document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const closeMenu = () => {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const revealItems = document.querySelectorAll(".reveal");

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  revealItems.forEach((item) => revealObserver.observe(item));
}

const serviceItems = document.querySelectorAll(".service-item");

serviceItems.forEach((item) => {
  const button = item.querySelector(".service-toggle");
  const icon = item.querySelector(".service-icon");

  button.addEventListener("click", () => {
    const shouldOpen = !item.classList.contains("open");

    serviceItems.forEach((otherItem) => {
      otherItem.classList.remove("open");
      otherItem.querySelector(".service-toggle").setAttribute("aria-expanded", "false");
      otherItem.querySelector(".service-icon").textContent = "+";
    });

    if (shouldOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
      icon.textContent = "−";
    }
  });
});

const projects = {
  onda: {
    title: "Onda",
    category: "Brand identity · Packaging",
    description: "A sun-soaked identity for a daily skincare ritual. We built Onda around the idea that small moments can feel like a main-character moment, then carried that feeling through every bottle, label, and launch asset.",
    tags: ["Strategy", "Art direction", "Packaging"]
  },
  noma: {
    title: "Noma",
    category: "Strategy · Digital · Campaign",
    description: "Noma makes coffee for people who take their time. A warm, rhythmic brand world and a playful digital experience turned a neighborhood roaster into a destination worth slowing down for.",
    tags: ["Positioning", "Web design", "Campaign"]
  },
  forma: {
    title: "Forma",
    category: "Brand identity · Digital experience",
    description: "Forma creates spaces for big ideas. We gave the architecture practice a flexible identity and a digital home that lets its work breathe—bold geometry, honest materials, and room to explore.",
    tags: ["Identity", "Digital design", "Development"]
  }
};

const dialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogDescription = document.querySelector("#dialog-description");
const dialogTags = document.querySelector("#dialog-tags");
const dialogClose = document.querySelector(".dialog-close");
const dialogContact = document.querySelector(".dialog-contact");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    dialogTitle.textContent = project.title;
    dialogCategory.textContent = project.category;
    dialogDescription.textContent = project.description;
    dialogTags.replaceChildren(...project.tags.map((tag) => {
      const element = document.createElement("span");
      element.textContent = tag;
      return element;
    }));
    dialog.showModal();
  });
});

dialogClose.addEventListener("click", () => dialog.close());
dialogContact.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

const heroVisual = document.querySelector("[data-tilt]");

if (heroVisual && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisual.style.setProperty("--ry", `${x * 5}deg`);
    heroVisual.style.setProperty("--rx", `${y * -5}deg`);
  });

  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.setProperty("--ry", "0deg");
    heroVisual.style.setProperty("--rx", "0deg");
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
