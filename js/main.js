(() => {
  "use strict";

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ============================================================
  // Bootstrap: load content.json, render the page, wire up form
  // ============================================================

  document.addEventListener("DOMContentLoaded", async () => {
    let data;
    try {
      const res = await fetch("content.json", { cache: "no-cache" });
      data = await res.json();
    } catch (err) {
      console.error("Could not load content.json:", err);
      data = window.__CONTENT_FALLBACK || {};
    }

    // Pre-compute derived values used in href attributes etc.
    data._computed = computeDerived(data);

    bindSimpleValues(data);
    bindAttributes(data);
    renderAllTemplates(data);
    initInteractivity();
    initBookingForm(data);
  });

  // ============================================================
  // Helpers
  // ============================================================

  function getByPath(obj, path) {
    return path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  }

  function computeDerived(d) {
    const wa = d?.contact?.whatsappNumber || "";
    const tel = d?.contact?.phoneTel || "";
    const email = d?.contact?.email || "";
    const addressLines = d?.contact?.addressLines || [];

    return {
      whatsappShortUrl: wa ? `https://wa.me/${wa}` : "#",
      whatsappHeaderUrl: wa
        ? `https://wa.me/${wa}?text=${encodeURIComponent(
            "Assalamu Alaikum, I saw your website and want to enquire about your goats."
          )}`
        : "#",
      whatsappFabUrl: wa
        ? `https://wa.me/${wa}?text=${encodeURIComponent(
            "Assalamu Alaikum, I saw your website and want to know more."
          )}`
        : "#",
      phoneHref: tel ? `tel:${tel}` : "#",
      emailHref: email ? `mailto:${email}` : "#",
      addressHtml: addressLines.map((l) => escapeHtml(l)).join("<br/>"),
    };
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ============================================================
  // Bind simple text / HTML values
  // ============================================================

  function bindSimpleValues(data) {
    $$("[data-bind]").forEach((el) => {
      const path = el.getAttribute("data-bind");
      const value = getByPath(data, path);
      if (value !== undefined && value !== null) el.textContent = value;
    });
    $$("[data-bind-html]").forEach((el) => {
      const path = el.getAttribute("data-bind-html");
      const value = getByPath(data, path);
      if (value !== undefined && value !== null) el.innerHTML = value;
    });
  }

  function bindAttributes(data) {
    $$("[data-bind-attr]").forEach((el) => {
      const spec = el.getAttribute("data-bind-attr");
      spec.split(",").forEach((pair) => {
        const [attr, path] = pair.split(":").map((s) => s.trim());
        if (!attr || !path) return;
        const value = getByPath(data, path);
        if (value !== undefined && value !== null) el.setAttribute(attr, value);
      });
    });
  }

  // ============================================================
  // Template renderers (for lists)
  // ============================================================

  function renderAllTemplates(data) {
    $$("[data-template]").forEach((el) => {
      const path = el.getAttribute("data-template");
      const items = getByPath(data, path);
      if (!items) return;

      switch (path) {
        case "hero.stats":         renderHeroStats(el, items); break;
        case "hero.trustBadges":   renderTrustBadges(el, items); break;
        case "trustStrip":         renderTrustStrip(el, items); break;
        case "audiences":          renderAudiences(el, items); break;
        case "about.paragraphs":   renderAboutParagraphs(el, items); break;
        case "about.checks":       renderCheckList(el, items); break;
        case "services.groups":   renderServiceGroups(el, items); break;
        case "gallery.items":     renderGallery(el, items); break;
        case "testimonials.items":renderTestimonials(el, items); break;
        case "form.purposes":      renderPurposes(el, items); break;
        case "form.breeds":        renderSelectOptions(el, items); break;
        case "form.weights":       renderSelectOptions(el, items); break;
      }
    });
  }

  function renderHeroStats(el, items) {
    el.innerHTML = items
      .map(
        (it) => `
          <li>
            <strong>${escapeHtml(it.value)}</strong>
            <span>${escapeHtml(it.label)}</span>
          </li>`
      )
      .join("");
  }

  function renderTrustBadges(el, items) {
    el.innerHTML = items.map((t) => `<span>${escapeHtml(t)}</span>`).join("");
  }

  function renderTrustStrip(el, items) {
    el.innerHTML = items
      .map(
        (t) => `
          <div><span aria-hidden="true">✓</span> ${escapeHtml(t)}</div>`
      )
      .join("");
  }

  function renderAudiences(el, items) {
    el.innerHTML = items
      .map(
        (a) => `
          <article class="audience-card${a.alt ? " audience-card--alt" : ""}">
            <div class="audience-card__icon" aria-hidden="true">${escapeHtml(a.icon)}</div>
            <h3>${escapeHtml(a.title)}</h3>
            <p>${escapeHtml(a.description)}</p>
            <a href="${escapeHtml(a.ctaHref)}" class="audience-card__cta">${escapeHtml(a.ctaText)}</a>
          </article>`
      )
      .join("");
  }

  function renderAboutParagraphs(el, items) {
    el.innerHTML = items.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  }

  function renderCheckList(el, items) {
    el.innerHTML = items.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
  }

  function renderServiceGroups(el, groups) {
    el.innerHTML = groups
      .map(
        (g) => `
          <p class="services-group-label${g.alt ? " services-group-label--gold" : ""}">
            <span>${escapeHtml(g.label)}</span>
          </p>
          <div class="services-grid">
            ${g.items
              .map(
                (s) => `
              <div class="service">
                <div class="service__icon" aria-hidden="true">${escapeHtml(s.icon)}</div>
                <h3>${escapeHtml(s.title)}</h3>
                <p>${escapeHtml(s.description)}</p>
              </div>`
              )
              .join("")}
          </div>`
      )
      .join("");
  }

  function renderGallery(el, items) {
    el.innerHTML = items
      .map(
        (g) => `
          <a href="#booking" class="gallery__item"
             style="background:linear-gradient(160deg,${escapeHtml(g.color1)},${escapeHtml(g.color2)})">
            <span class="gallery__tag">${escapeHtml(g.label)}</span>
          </a>`
      )
      .join("");
  }

  function renderTestimonials(el, items) {
    el.innerHTML = items
      .map(
        (t) => `
          <blockquote>
            <p>"${escapeHtml(t.quote)}"</p>
            <footer>${escapeHtml(t.author)}</footer>
          </blockquote>`
      )
      .join("");
  }

  function renderPurposes(el, items) {
    // Keep the legend, append the radio chips
    const legend = el.querySelector("legend");
    el.innerHTML = "";
    if (legend) el.appendChild(legend);
    items.forEach((p) => {
      const label = document.createElement("label");
      label.className = "purpose";
      label.innerHTML = `
        <input type="radio" name="purpose" value="${escapeHtml(p.value)}"${p.default ? " checked" : ""}>
        <span>${escapeHtml(p.label)}</span>`;
      el.appendChild(label);
    });
  }

  function renderSelectOptions(selectEl, items) {
    // Keep the first placeholder <option> if present
    const placeholder = selectEl.querySelector('option[value=""]');
    selectEl.innerHTML = "";
    if (placeholder) selectEl.appendChild(placeholder);
    items.forEach((label) => {
      const opt = document.createElement("option");
      opt.textContent = label;
      selectEl.appendChild(opt);
    });
  }

  // ============================================================
  // Page interactivity (nav, scroll reveal, year, etc.)
  // ============================================================

  function initInteractivity() {
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const header = $("#siteHeader");
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const navToggle = $("#navToggle");
    const nav = $("#primaryNav");
    if (navToggle && nav) {
      navToggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(open));
        navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });
      $$("a", nav).forEach((a) =>
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        })
      );
    }

    const revealEls = $$(
      ".section, .hero__content, .hero__form-wrap, .service, .gallery__item, blockquote, .audience-card"
    );
    revealEls.forEach((el) => el.classList.add("reveal"));

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // ============================================================
  // Booking / enquiry form (Web3Forms + WhatsApp)
  // ============================================================

  function initBookingForm(data) {
    const form = $("#bookingForm");
    const hint = $("#formHint");
    if (!form) return;

    const WHATSAPP_NUMBER = data?.contact?.whatsappNumber || "";
    const WEB3FORMS_ACCESS_KEY = data?.form?.web3FormsAccessKey || "";

    const setHint = (text, color) => {
      if (!hint) return;
      hint.textContent = text;
      hint.style.color = color || "";
    };

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : "";

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Honeypot
      if (form.elements.botcheck && form.elements.botcheck.checked) return;

      // Validation
      let valid = true;
      $$(".field", form).forEach((f) => f.classList.remove("error"));
      const required = ["name", "phone", "city", "breed", "weight"];
      required.forEach((id) => {
        const input = form.elements[id];
        if (!input) return;
        const value = (input.value || "").trim();
        const phoneOk = id !== "phone" || /^[+0-9 \-]{7,}$/.test(value);
        if (!value || !phoneOk) {
          input.closest(".field")?.classList.add("error");
          valid = false;
        }
      });
      if (!valid) {
        setHint("Please fill in all required fields with valid details.", "#c0392b");
        return;
      }

      const purposeInput = form.querySelector('input[name="purpose"]:checked');
      const payloadData = {
        purpose: purposeInput ? purposeInput.value : "General enquiry",
        name:    form.elements.name.value.trim(),
        phone:   form.elements.phone.value.trim(),
        city:    form.elements.city.value.trim(),
        breed:   form.elements.breed.value,
        weight:  form.elements.weight.value,
        notes:   (form.elements.notes.value || "").trim(),
      };

      // WhatsApp message
      const message =
        `Assalamu Alaikum, I'd like to enquire about your goats.%0A%0A` +
        `*Enquiry type:* ${encodeURIComponent(payloadData.purpose)}%0A` +
        `*Name:* ${encodeURIComponent(payloadData.name)}%0A` +
        `*Phone:* ${encodeURIComponent(payloadData.phone)}%0A` +
        `*City:* ${encodeURIComponent(payloadData.city)}%0A` +
        `*Preferred breed:* ${encodeURIComponent(payloadData.breed)}%0A` +
        `*Weight / age:* ${encodeURIComponent(payloadData.weight)}%0A` +
        (payloadData.notes ? `*Notes:* ${encodeURIComponent(payloadData.notes)}%0A` : "") +
        `%0AJazakAllah khair.`;
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

      // Open WhatsApp synchronously (popup-blocker safe)
      window.open(waUrl, "_blank", "noopener");

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }
      setHint("Opening WhatsApp & emailing your enquiry to the farm…");

      // Fire Web3Forms in background
      if (!WEB3FORMS_ACCESS_KEY) {
        setHint("WhatsApp is open with your details. (Email service not configured.)", "#b08a32");
        if (submitBtn) {
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }, 1500);
        }
        return;
      }

      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New enquiry — ${payloadData.purpose} — ${payloadData.name}`,
        from_name: `${data?.brand?.fullName || "Website"} enquiry form`,
        replyto: `${payloadData.name} <${payloadData.phone}>`,
        "Enquiry type": payloadData.purpose,
        Name: payloadData.name,
        Phone: payloadData.phone,
        City: payloadData.city,
        "Preferred breed": payloadData.breed,
        "Weight / age": payloadData.weight,
        Notes: payloadData.notes || "—",
      };

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      })
        .then((res) => res.json())
        .then((result) => {
          if (result && result.success) {
            setHint(
              "✓ Enquiry sent! The farm will get back to you on WhatsApp shortly.",
              "#0f5132"
            );
            form.reset();
            const defaultRadio = form.querySelector(
              'input[name="purpose"]:first-of-type'
            );
            if (defaultRadio) defaultRadio.checked = true;
          } else {
            setHint(
              "Couldn't email the farm, but WhatsApp is open with your details — please hit send there.",
              "#b08a32"
            );
          }
        })
        .catch(() => {
          setHint(
            "Email service unavailable right now — please send the WhatsApp message that just opened.",
            "#b08a32"
          );
        })
        .finally(() => {
          setTimeout(() => {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = originalBtnText;
            }
          }, 1500);
        });
    });

    // Clear error styling on input
    $$("input, select, textarea", form).forEach((el) => {
      el.addEventListener("input", () => {
        el.closest(".field")?.classList.remove("error");
      });
    });
  }
})();
