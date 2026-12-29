import { portfolioData as data } from "./data.js";

// ==================== HELPERS ====================
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderTwoTone(target, segments) {
  if (!target) return;
  target.innerHTML = segments
    .map((seg) =>
      seg.muted
        ? `<span class="text-muted">${escapeHtml(seg.text)}</span>`
        : escapeHtml(seg.text)
    )
    .join("");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function getMarkSvg(style) {
  const icons = {
    spark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z"/></svg>`,
    grid: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2" opacity="0.5"/><rect x="3" y="13" width="8" height="8" rx="2" opacity="0.5"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>`,
    wave: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 15c3-6 6-6 9 0s6 6 9 0"/></svg>`,
  };
  return icons[style] || "";
}

// ==================== HYDRATE CONTENT ====================
document.title = `${data.profile.fullName} — ${data.profile.role}`;

// Navigation
const navHtml = data.nav
  .map((item) => `<a href="${item.href}">${escapeHtml(item.label)}</a>`)
  .join("");
document.getElementById("nav-links").innerHTML = navHtml;
document.getElementById("mobile-nav-links").innerHTML = navHtml;

// Hero
document.getElementById("greeting-text").textContent = data.profile.greeting;
document.getElementById("availability-text").textContent = data.profile.availability;
document.getElementById("location-text").textContent = data.profile.locationShort;
document.getElementById("hero-bio").textContent = data.profile.heroBio;
document.getElementById("hero-portrait").src = data.profile.portraitSrc;
document.getElementById("nav-avatar").src = data.profile.portraitSrc;
renderTwoTone(document.getElementById("hero-headline"), data.profile.heroHeadline);

document.getElementById("hero-highlights").innerHTML = data.heroHighlights
  .map(
    (h) => `
    <figure class="floating-testimonial ${h.variant === "yellow" ? "is-yellow" : "is-light"}">
      <div class="t-author">
        <span class="t-avatar" style="background:${h.avatarColor}">${escapeHtml(h.initials)}</span>
        <div>
          <div class="t-name">${escapeHtml(h.title)}</div>
          <div class="t-role">${escapeHtml(h.subtitle)}</div>
        </div>
      </div>
      <blockquote class="t-quote">${escapeHtml(h.summary)}</blockquote>
    </figure>`
  )
  .join("");

// Stats strip
document.getElementById("stats-strip").innerHTML = data.stats
  .map(
    (s) => `
    <div class="stat-cell reveal">
      <div class="stat-number">
        <span class="counter" data-target="${s.value}" data-animate="${s.animate}">${s.animate ? "0" : s.value}</span>
        ${s.suffix ? `<span class="stat-suffix">${escapeHtml(s.suffix)}</span>` : ""}
      </div>
      <div class="stat-label">${escapeHtml(s.label)}</div>
    </div>`
  )
  .join("");

// About
renderTwoTone(document.getElementById("about-headline"), data.about.headline);
document.getElementById("about-paragraphs").innerHTML = data.about.paragraphs
  .map((p) => `<p>${escapeHtml(p)}</p>`)
  .join("");
document.getElementById("about-cta").textContent = data.about.ctaLabel;

// Donut Chart + 4 Skill Focus Cards
const donutSvg = document.getElementById("tools-donut");
const donutLabel = document.getElementById("donut-label");
const donutValue = document.getElementById("donut-value");
const radius = 92;
const circumference = 2 * Math.PI * radius;
const gap = 8;
let offsetAcc = 0;

donutSvg.innerHTML = data.skillFocus
  .map((tool) => {
    const segLen = Math.max(0, (tool.percent / 100) * circumference - gap);
    const dashOffset = -offsetAcc;
    offsetAcc += (tool.percent / 100) * circumference;
    return `<circle
      class="donut-segment"
      data-tool="${tool.id}"
      cx="130" cy="130" r="${radius}"
      stroke="${tool.color}"
      stroke-dasharray="${segLen} ${circumference - segLen}"
      stroke-dashoffset="${dashOffset}"
      stroke-linecap="butt"
    />`;
  })
  .join("");

document.getElementById("tools-row").innerHTML = data.skillFocus
  .map(
    (tool) => `
    <article class="tool-card reveal" data-tool="${tool.id}" tabindex="0">
      <div class="tool-card-top">
        <span class="tool-icon-box">
          ${escapeHtml(tool.badgeText)}
          <span class="tool-dot" style="background:${tool.color}"></span>
        </span>
      </div>
      <h3>${escapeHtml(tool.name)}</h3>
      <p>${escapeHtml(tool.description)}</p>
    </article>`
  )
  .join("");

function setActiveTool(toolId) {
  const tool = data.skillFocus.find((t) => t.id === toolId);
  document.querySelectorAll(".donut-segment").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.tool === toolId);
    el.classList.toggle("is-dimmed", Boolean(toolId) && el.dataset.tool !== toolId);
  });
  document.querySelectorAll(".tool-card, .donut-float-icon").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.tool === toolId);
  });
  if (tool) {
    donutLabel.textContent = tool.name;
    donutValue.textContent = "";
  } else {
    donutLabel.innerHTML = "Skill<br />Focus";
    donutValue.textContent = "";
  }
}

document.querySelectorAll("[data-tool]").forEach((el) => {
  el.addEventListener("mouseenter", () => setActiveTool(el.dataset.tool));
  el.addEventListener("mouseleave", () => setActiveTool(null));
  el.addEventListener("focus", () => setActiveTool(el.dataset.tool));
  el.addEventListener("blur", () => setActiveTool(null));
});

// Technical Skills Interactive Tabs
renderTwoTone(document.getElementById("services-headline"), data.skillsSection.headline);
document.getElementById("services-aside").textContent = data.skillsSection.aside;

let activeSkillTab = data.skillsSection.tabs[0].id;
const servicesListEl = document.getElementById("services-list");
const serviceCardEl = document.getElementById("service-detail-card");

function renderSkillDetail(tabId) {
  const s = data.skillsSection.tabs.find((item) => item.id === tabId);
  if (!s) return;
  const badgeClass =
    s.badgeTone === "dark"
      ? "pill-dark"
      : s.badgeTone === "gradient"
      ? "pill-gradient"
      : "pill-acid";

  serviceCardEl.style.opacity = "0";
  serviceCardEl.style.transform = "translateY(6px)";

  setTimeout(() => {
    serviceCardEl.innerHTML = `
      <div>
        <div class="service-card-top">
          <div>
            <h3>${escapeHtml(s.title)}</h3>
            <span class="service-turnaround">${escapeHtml(s.meta)}</span>
          </div>
          <span class="pill ${badgeClass}">${escapeHtml(s.badge)}</span>
        </div>
        <p class="service-desc" style="margin-top:16px">${escapeHtml(s.description)}</p>
      </div>
      <ul class="check-list">
        ${s.items
          .map(
            (d) =>
              `<li><span class="check-icon" aria-hidden="true">&#10003;</span>${escapeHtml(d)}</li>`
          )
          .join("")}
      </ul>
      <button type="button" class="btn btn-gradient btn-block hire-trigger" data-topic="${escapeHtml(s.title)}">Get In Touch</button>
    `;
    bindHireButtons(serviceCardEl);
    serviceCardEl.style.opacity = "1";
    serviceCardEl.style.transform = "translateY(0)";
  }, 110);
}

servicesListEl.innerHTML = data.skillsSection.tabs
  .map(
    (s, idx) => `
    <button type="button" class="service-tab ${idx === 0 ? "is-active" : ""}" role="tab" aria-selected="${idx === 0}" data-service="${s.id}">
      <div class="service-tab-head">
        <h3>${escapeHtml(s.title)}</h3>
        <span class="service-arrow" aria-hidden="true">&rarr;</span>
      </div>
      <p>${escapeHtml(s.short)}</p>
    </button>`
  )
  .join("");

servicesListEl.querySelectorAll(".service-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeSkillTab = btn.dataset.service;
    servicesListEl.querySelectorAll(".service-tab").forEach((t) => {
      const isActive = t.dataset.service === activeSkillTab;
      t.classList.toggle("is-active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });
    renderSkillDetail(activeSkillTab);
  });
});

renderSkillDetail(activeSkillTab);

// Companies Strip
document.getElementById("clients-count").textContent = data.companies.count;
document.getElementById("clients-label").textContent = data.companies.label;
document.getElementById("clients-meta-pill").textContent = data.companies.meta;
document.getElementById("companies-grid").innerHTML = data.companies.list
  .map(
    (c) => `
    <div class="company-cell reveal">
      <div class="company-brand-row">${getMarkSvg(c.style)}<span>${escapeHtml(c.name)}</span></div>
      <div class="company-role">${escapeHtml(c.role)}</div>
      <div class="company-meta">${escapeHtml(c.period)} · ${escapeHtml(c.location)}</div>
    </div>`
  )
  .join("");

// Experience Timeline
renderTwoTone(document.getElementById("experience-headline"), data.experience.headline);
document.getElementById("experience-aside").textContent = data.experience.aside;
document.getElementById("experience-list").innerHTML = data.experience.roles
  .map(
    (r) => `
    <article class="exp-card reveal ${r.current ? "is-current" : ""}">
      <div class="exp-left">
        <div class="exp-period-row">
          ${r.current ? `<span class="pill pill-acid">Current</span>` : ""}
          <span class="exp-period">${escapeHtml(r.period)}</span>
        </div>
        <h3 class="exp-role">${escapeHtml(r.title)}</h3>
        <div class="exp-company">${escapeHtml(r.company)} &middot; ${escapeHtml(r.location)}</div>
      </div>
      <div class="exp-right">
        <ul class="exp-bullets">
          ${r.highlights.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      </div>
    </article>`
  )
  .join("");

// Education, Achievements & Direct Contact Cards
renderTwoTone(document.getElementById("credentials-headline"), data.credentials.headline);
document.getElementById("credentials-aside").textContent = data.credentials.aside;

const edu = data.credentials.education;
const contact = data.credentials.contactCard;

document.getElementById("credentials-grid").innerHTML = `
  <article class="pricing-card is-light reveal">
    <div>
      <span class="pill pill-acid">${escapeHtml(edu.badge)}</span>
      <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
      <div class="edu-school">${escapeHtml(edu.institution)} &middot; ${escapeHtml(edu.years)}</div>
      <ul class="pricing-features">
        ${edu.achievements
          .map(
            (a) =>
              `<li><span class="check-icon" aria-hidden="true">&#10003;</span><span>${escapeHtml(a)}</span></li>`
          )
          .join("")}
      </ul>
    </div>
    <div class="pricing-footer-bar">
      <div>
        <div class="price-value" style="font-size:20px">${escapeHtml(edu.years)}</div>
        <div class="price-period">${escapeHtml(edu.institution)} &middot; Language: ${escapeHtml(edu.language)}</div>
      </div>
      <a href="#experience" class="btn btn-dark">View Experience</a>
    </div>
  </article>

  <article class="pricing-card is-dark reveal" data-delay="80">
    <div>
      <div class="pricing-card-head">
        <span class="pill pill-dark">${escapeHtml(contact.badge)}</span>
        <h3 style="margin:0;font-size:24px;font-weight:500;letter-spacing:-0.025em;line-height:1.2">${escapeHtml(contact.title)}</h3>
        <p>${escapeHtml(contact.description)}</p>
      </div>
      <div class="contact-detail-list">
        ${contact.details
          .map(
            (d) => `
          <div class="contact-detail-item">
            <span>${escapeHtml(d.label)}</span>
            ${
              d.href
                ? `<a href="${d.href}"${d.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(d.value)}</a>`
                : `<strong>${escapeHtml(d.value)}</strong>`
            }
          </div>`
          )
          .join("")}
      </div>
    </div>
    <div class="pricing-footer-bar">
      <div>
        <div class="price-value" style="font-size:20px">India</div>
        <div class="price-period">Available via LinkedIn &amp; email</div>
      </div>
      <button type="button" class="btn btn-white hire-trigger">Get In Touch</button>
    </div>
  </article>
`;

// Footer
renderTwoTone(document.getElementById("footer-headline"), data.footer.headline);
document.getElementById("footer-note").textContent = data.footer.note;
document.getElementById("footer-copyright").textContent = data.footer.copyright;
document.getElementById("copy-email-label").textContent = `Copy ${data.profile.email}`;
document.getElementById("success-email").textContent = data.profile.email;
document.getElementById("footer-socials").innerHTML = data.profile.social
  .map(
    (s) =>
      `<a href="${s.href}"${s.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(s.label)}</a>`
  )
  .join("");

document.getElementById("copy-email-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(data.profile.email);
    showToast(`Copied ${data.profile.email}`);
  } catch {
    showToast(data.profile.email);
  }
});

// Live local time (IST)
function updateClock() {
  const el = document.getElementById("live-time-label");
  try {
    const formatted = new Intl.DateTimeFormat("en-IN", {
      timeZone: data.profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
    el.textContent = `${data.profile.locationShort} — ${formatted} IST`;
  } catch {
    el.textContent = data.profile.location;
  }
}
updateClock();
setInterval(updateClock, 30000);

// Smooth scroll to very top when clicking brand avatar
document.querySelector(".brand-mark").addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", "#top");
});

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("is-open");
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileNav.setAttribute("aria-hidden", String(!isOpen));
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  });
});

// ==================== CONTACT MODAL ====================
function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openContactModal(topic) {
  const form = document.getElementById("contact-form");
  const success = document.getElementById("form-success");
  const select = document.getElementById("contact-topic-select");
  form.hidden = false;
  success.hidden = true;
  if (topic) {
    const exists = Array.from(select.options).some((opt) => opt.value === topic);
    if (!exists) {
      const opt = document.createElement("option");
      opt.value = topic;
      opt.textContent = topic;
      select.prepend(opt);
    }
    select.value = topic;
  }
  openModal("contact-modal");
}

function bindHireButtons(scope = document) {
  scope.querySelectorAll(".hire-trigger").forEach((btn) => {
    if (btn._hireBound) return;
    btn._hireBound = true;
    btn.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      openContactModal(btn.dataset.topic);
    });
  });
}

bindHireButtons();

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal(backdrop.id);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal("contact-modal");
});

// Contact form opens pre-filled mailto draft
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const subject = encodeURIComponent(`${fd.get("topic")} — from ${fd.get("name")}`);
  const body = encodeURIComponent(
    `Hi Sarbjeet,\n\n${fd.get("message")}\n\n— ${fd.get("name")} (${fd.get("email")})`
  );
  window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
  document.getElementById("contact-form").hidden = true;
  document.getElementById("form-success").hidden = false;
  e.target.reset();
  showToast("Opening email draft!");
});

// ==================== SCROLL REVEAL & COUNTERS ====================
function animateCounter(el) {
  if (el.dataset.animate !== "true" || el.dataset.done === "true") return;
  el.dataset.done = "true";
  const target = Number(el.dataset.target);
  const duration = 850;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => {
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".counter").forEach(animateCounter);
      }, delay);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Active nav link highlight on scroll
const sectionIds = data.nav.map((n) => n.href.replace("#", ""));
window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY + 140;
    let current = "";
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && sec.offsetTop <= y) current = id;
    });
    document.querySelectorAll(".nav-links a").forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${current}`);
    });
  },
  { passive: true }
);
