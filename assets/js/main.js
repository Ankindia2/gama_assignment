(function () {
  const body = document.body;
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const themeToggle = document.querySelector(".theme-toggle");
  const counters = document.querySelectorAll(".stat-number");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const projectDetailItems = document.querySelectorAll(".project-detail");
  const lightbox = document.querySelector(".lightbox");
  const lightboxTitle = document.querySelector(".lightbox h3");
  const lightboxText = document.querySelector(".lightbox p");
  const lightboxClose = document.querySelector(".lightbox-close");
  const contactForm = document.querySelector(".contact-form");
  const year = document.querySelector("#year");
  let activePreviewTrigger = null;

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") {
    body.classList.add("dark");
    themeToggle?.setAttribute("aria-pressed", "true");
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    body.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("is-open");
      body.classList.remove("menu-open");
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });

  themeToggle?.addEventListener("click", () => {
    const isDark = body.classList.toggle("dark");
    themeToggle.setAttribute("aria-pressed", String(isDark));
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  });

  function animateCounter(counter) {
    const target = Number(counter.dataset.target || "0");
    const duration = 1300;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.45 })
    : null;

  counters.forEach((counter) => {
    if (counterObserver) {
      counterObserver.observe(counter);
    } else {
      animateCounter(counter);
    }
  });

  function openLightbox(item) {
    activePreviewTrigger = item;
    lightboxTitle.textContent = item.dataset.title || "Certificate Preview";
    lightboxText.textContent = item.dataset.detail || "Certificate placeholder";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    activePreviewTrigger?.focus();
    activePreviewTrigger = null;
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  projectDetailItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox?.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = contactForm.querySelector(".form-status");
    if (status) {
      status.textContent = "Thank you. This demo form is ready to connect with WPForms Lite or Contact Form 7 in WordPress.";
    }
    contactForm.reset();
  });
})();
