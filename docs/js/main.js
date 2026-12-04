/**
 * Main UI rendering, interactive modals, editable education manager,
 * and Flask + MongoDB contact form integration.
 */
(function () {
  const EDU_STORAGE_KEY = "darshan_portfolio_education_v1";
  const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getApiBaseUrl() {
    return (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.API_BASE_URL) || "";
  }

  /* ------------------------------------------------------------------
     1. Skills Section
     ------------------------------------------------------------------ */
  function renderSkills(filterCategory = "All") {
    const container = document.getElementById("skillsGrid");
    if (!container) return;

    const skills = window.PORTFOLIO_DEFAULT_DATA.skills.filter(
      (s) => filterCategory === "All" || s.category === filterCategory
    );

    container.innerHTML = skills
      .map(
        (skill) => `
      <div class="col-md-6 col-lg-3 reveal is-visible">
        <article class="skill-card h-100">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <div class="skill-icon-box">
              <i class="bi ${escapeHtml(skill.icon)}" aria-hidden="true"></i>
            </div>
            <span class="skill-category-badge">${escapeHtml(skill.category)}</span>
          </div>
          <div class="d-flex align-items-baseline justify-content-between mb-2">
            <h3 class="h5 fw-bold mb-0">${escapeHtml(skill.name)}</h3>
            <span class="skill-percent">${skill.level}%</span>
          </div>
          <p class="skill-summary mb-3">${escapeHtml(skill.summary)}</p>
          <div class="progress skill-progress" role="progressbar" aria-label="${escapeHtml(skill.name)} proficiency" aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar skill-progress-bar" data-level="${skill.level}" style="width: 0%"></div>
          </div>
        </article>
      </div>`
      )
      .join("");

    requestAnimationFrame(() => {
      container.querySelectorAll(".skill-progress-bar[data-level]").forEach((bar) => {
        bar.style.width = `${bar.getAttribute("data-level")}%`;
      });
    });
  }

  function initSkillFilters() {
    const buttons = document.querySelectorAll("[data-skill-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", function () {
        buttons.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        renderSkills(this.getAttribute("data-skill-filter"));
      });
    });
  }

  /* ------------------------------------------------------------------
     2. Projects Section & Interactive Live Demo Modal
     ------------------------------------------------------------------ */
  function renderProjects(filterCategory = "All") {
    const container = document.getElementById("projectsGrid");
    if (!container) return;

    const projects = window.PORTFOLIO_DEFAULT_DATA.projects.filter(
      (p) => filterCategory === "All" || p.category === filterCategory
    );

    container.innerHTML = projects
      .map(
        (project) => `
      <div class="col-md-6 reveal is-visible">
        <article class="project-card h-100 d-flex flex-column">
          <div class="project-image-wrap">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" class="project-image" loading="lazy" />
            <span class="project-category-pill">${escapeHtml(project.category)}</span>
          </div>
          <div class="project-body d-flex flex-column flex-grow-1 p-4">
            <h3 class="h4 fw-bold mb-2">${escapeHtml(project.title)}</h3>
            <p class="project-desc mb-3">${escapeHtml(project.shortDescription)}</p>
            <div class="d-flex flex-wrap gap-2 mb-4">
              ${project.technologies
                .map((tech) => `<span class="tech-badge">${escapeHtml(tech)}</span>`)
                .join("")}
            </div>
            <div class="mt-auto d-flex flex-wrap gap-2 pt-2 border-top border-subtle">
              <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary btn-sm flex-grow-1">
                <i class="bi bi-github me-1" aria-hidden="true"></i>GitHub
              </a>
              <button type="button" class="btn btn-primary btn-sm flex-grow-1 js-live-demo" data-project-id="${escapeHtml(project.id)}">
                <i class="bi bi-play-circle me-1" aria-hidden="true"></i>Live Demo
              </button>
            </div>
          </div>
        </article>
      </div>`
      )
      .join("");

    container.querySelectorAll(".js-live-demo").forEach((btn) => {
      btn.addEventListener("click", function () {
        openProjectModal(this.getAttribute("data-project-id"));
      });
    });
  }

  function openProjectModal(projectId) {
    const project = window.PORTFOLIO_DEFAULT_DATA.projects.find((p) => p.id === projectId);
    const modalEl = document.getElementById("projectDemoModal");
    if (!project || !modalEl || !window.bootstrap) return;

    document.getElementById("demoModalTitle").textContent = project.title;
    document.getElementById("demoModalCategory").textContent = project.category;
    const imgEl = document.getElementById("demoModalImage");
    imgEl.src = project.image;
    imgEl.alt = `${project.title} interactive preview`;
    document.getElementById("demoModalDescription").textContent = project.shortDescription;

    document.getElementById("demoModalTech").innerHTML = project.technologies
      .map((t) => `<span class="tech-badge">${escapeHtml(t)}</span>`)
      .join("");

    document.getElementById("demoModalHighlights").innerHTML = project.highlights
      .map(
        (item) =>
          `<li class="mb-2"><i class="bi bi-check-circle-fill text-primary me-2" aria-hidden="true"></i>${escapeHtml(item)}</li>`
      )
      .join("");

    document.getElementById("demoModalMetrics").innerHTML = project.metrics
      .map(
        (m) => `
      <div class="col-4">
        <div class="demo-metric-box text-center p-2 rounded-3">
          <div class="fw-bold text-primary fs-5">${escapeHtml(m.value)}</div>
          <div class="small text-secondary">${escapeHtml(m.label)}</div>
        </div>
      </div>`
      )
      .join("");

    document.getElementById("demoModalGithub").href = project.githubUrl;

    window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function initProjectFilters() {
    const buttons = document.querySelectorAll("[data-project-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", function () {
        buttons.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        renderProjects(this.getAttribute("data-project-filter"));
      });
    });
  }

  /* ------------------------------------------------------------------
     3. Editable Education Section
     ------------------------------------------------------------------ */
  function loadEducationData() {
    try {
      const saved = localStorage.getItem(EDU_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (_err) {
      // Fallback to default data if localStorage is unavailable or malformed
    }
    return window.PORTFOLIO_DEFAULT_DATA.education.map((item) => ({ ...item }));
  }

  function saveEducationData(items) {
    localStorage.setItem(EDU_STORAGE_KEY, JSON.stringify(items));
  }

  function renderEducation() {
    const timeline = document.getElementById("educationTimeline");
    if (!timeline) return;

    const items = loadEducationData();
    timeline.innerHTML = items
      .map(
        (edu) => `
      <div class="timeline-item reveal is-visible">
        <div class="timeline-marker" aria-hidden="true"></div>
        <article class="timeline-card">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
            <span class="timeline-period"><i class="bi bi-calendar3 me-1" aria-hidden="true"></i>${escapeHtml(edu.period)}</span>
            <span class="timeline-score">${escapeHtml(edu.score)}</span>
          </div>
          <h3 class="h5 fw-bold mb-1">${escapeHtml(edu.degree)}</h3>
          <p class="timeline-institution mb-2">
            <i class="bi bi-mortarboard-fill me-1 text-primary" aria-hidden="true"></i>
            ${escapeHtml(edu.institution)}
            ${edu.location ? `<span class="opacity-75"> • ${escapeHtml(edu.location)}</span>` : ""}
          </p>
          <p class="mb-0 text-secondary-custom">${escapeHtml(edu.description)}</p>
        </article>
      </div>`
      )
      .join("");
  }

  function initEducationEditor() {
    const openBtn = document.getElementById("openEducationEditorBtn");
    const modalEl = document.getElementById("educationEditorModal");
    const listContainer = document.getElementById("eduEditorList");
    const addForm = document.getElementById("eduAddForm");
    const resetBtn = document.getElementById("eduResetDefaultBtn");
    const exportBtn = document.getElementById("eduCopyJsonBtn");

    if (!openBtn || !modalEl || !listContainer || !addForm) return;

    function renderEditorRows() {
      const items = loadEducationData();
      listContainer.innerHTML = items
        .map(
          (edu, idx) => `
        <div class="edu-editor-item p-3 rounded-3 mb-3 border" data-edu-index="${idx}">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <strong class="small text-primary text-uppercase">Entry #${idx + 1}</strong>
            <button type="button" class="btn btn-outline-danger btn-sm js-delete-edu" data-index="${idx}" title="Remove entry">
              <i class="bi bi-trash"></i>
            </button>
          </div>
          <div class="row g-2">
            <div class="col-md-7">
              <input type="text" class="form-control form-control-sm js-edu-field" data-field="degree" value="${escapeHtml(edu.degree)}" placeholder="Degree / Certificate" />
            </div>
            <div class="col-md-5">
              <input type="text" class="form-control form-control-sm js-edu-field" data-field="period" value="${escapeHtml(edu.period)}" placeholder="e.g. 2022 - 2026" />
            </div>
            <div class="col-md-5">
              <input type="text" class="form-control form-control-sm js-edu-field" data-field="institution" value="${escapeHtml(edu.institution)}" placeholder="Institution Name" />
            </div>
            <div class="col-md-4">
              <input type="text" class="form-control form-control-sm js-edu-field" data-field="location" value="${escapeHtml(edu.location || "")}" placeholder="Location" />
            </div>
            <div class="col-md-3">
              <input type="text" class="form-control form-control-sm js-edu-field" data-field="score" value="${escapeHtml(edu.score)}" placeholder="CGPA / %" />
            </div>
            <div class="col-12">
              <textarea class="form-control form-control-sm js-edu-field" data-field="description" rows="2" placeholder="Highlights or coursework">${escapeHtml(edu.description)}</textarea>
            </div>
          </div>
        </div>`
        )
        .join("");

      listContainer.querySelectorAll(".js-edu-field").forEach((input) => {
        input.addEventListener("input", function () {
          const parent = this.closest("[data-edu-index]");
          const idx = Number(parent.getAttribute("data-edu-index"));
          const field = this.getAttribute("data-field");
          const current = loadEducationData();
          if (current[idx]) {
            current[idx][field] = this.value;
            saveEducationData(current);
            renderEducation();
          }
        });
      });

      listContainer.querySelectorAll(".js-delete-edu").forEach((btn) => {
        btn.addEventListener("click", function () {
          const idx = Number(this.getAttribute("data-index"));
          const current = loadEducationData();
          if (current.length <= 1) {
            showToast("At least one education entry must remain.", "warning");
            return;
          }
          current.splice(idx, 1);
          saveEducationData(current);
          renderEditorRows();
          renderEducation();
        });
      });
    }

    openBtn.addEventListener("click", function () {
      renderEditorRows();
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    });

    addForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const degree = document.getElementById("newEduDegree").value.trim();
      const institution = document.getElementById("newEduInstitution").value.trim();
      const period = document.getElementById("newEduPeriod").value.trim();
      const score = document.getElementById("newEduScore").value.trim();
      const location = document.getElementById("newEduLocation").value.trim();
      const description = document.getElementById("newEduDescription").value.trim();

      if (!degree || !institution || !period) {
        showToast("Please fill in Degree, Institution, and Period.", "warning");
        return;
      }

      const current = loadEducationData();
      current.unshift({
        id: `edu-${Date.now()}`,
        degree,
        institution,
        period,
        score: score || "Completed",
        location: location || "India",
        description: description || "Academic coursework and project work.",
      });
      saveEducationData(current);
      addForm.reset();
      renderEditorRows();
      renderEducation();
      showToast("Education entry added!", "success");
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        localStorage.removeItem(EDU_STORAGE_KEY);
        renderEditorRows();
        renderEducation();
        showToast("Education details reset to defaults.", "info");
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", async function () {
        const json = JSON.stringify(loadEducationData(), null, 2);
        try {
          await navigator.clipboard.writeText(json);
          showToast("Updated Education JSON copied to clipboard!", "success");
        } catch (_err) {
          showToast("Could not access clipboard; changes are saved locally.", "info");
        }
      });
    }
  }

  /* ------------------------------------------------------------------
     4. Certifications Section & Preview Modal
     ------------------------------------------------------------------ */
  function renderCertifications(filterType = "all") {
    const container = document.getElementById("certificationsGrid");
    if (!container) return;

    const certs = window.PORTFOLIO_DEFAULT_DATA.certifications.filter(
      (c) => filterType === "all" || c.type === filterType
    );

    container.innerHTML = certs
      .map(
        (cert) => `
      <div class="col-md-6 reveal is-visible">
        <article class="cert-card h-100 d-flex flex-column">
          <div class="d-flex align-items-start justify-content-between gap-2 mb-3">
            <span class="cert-type-badge ${cert.type === "internship" ? "badge-internship" : "badge-workshop"}">
              <i class="bi ${cert.type === "internship" ? "bi-briefcase-fill" : "bi-award-fill"} me-1" aria-hidden="true"></i>
              ${escapeHtml(cert.badge)}
            </span>
            <span class="small text-secondary">${escapeHtml(cert.date)}</span>
          </div>
          <h3 class="h5 fw-bold mb-1">${escapeHtml(cert.title)}</h3>
          <p class="text-primary fw-semibold small mb-2">${escapeHtml(cert.issuer)}</p>
          <p class="cert-summary mb-3">${escapeHtml(cert.summary)}</p>
          <div class="d-flex flex-wrap gap-1 mb-3">
            ${cert.skills.map((s) => `<span class="tech-badge">${escapeHtml(s)}</span>`).join("")}
          </div>
          <div class="mt-auto d-flex align-items-center justify-content-between pt-2 border-top border-subtle">
            <span class="small font-monospace text-secondary">ID: ${escapeHtml(cert.credentialId)}</span>
            <button type="button" class="btn btn-sm btn-outline-primary js-view-cert" data-cert-id="${escapeHtml(cert.id)}">
              View Certificate
            </button>
          </div>
        </article>
      </div>`
      )
      .join("");

    container.querySelectorAll(".js-view-cert").forEach((btn) => {
      btn.addEventListener("click", function () {
        openCertModal(this.getAttribute("data-cert-id"));
      });
    });
  }

  function openCertModal(certId) {
    const cert = window.PORTFOLIO_DEFAULT_DATA.certifications.find((c) => c.id === certId);
    const modalEl = document.getElementById("certificateModal");
    if (!cert || !modalEl || !window.bootstrap) return;

    document.getElementById("certModalType").textContent = cert.badge;
    document.getElementById("certModalTitle").textContent = cert.title;
    document.getElementById("certModalIssuer").textContent = cert.issuer;
    document.getElementById("certModalDate").textContent = cert.date;
    document.getElementById("certModalId").textContent = cert.credentialId;
    document.getElementById("certModalSummary").textContent = cert.summary;
    document.getElementById("certModalSkills").innerHTML = cert.skills
      .map((s) => `<span class="tech-badge">${escapeHtml(s)}</span>`)
      .join("");

    window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function initCertFilters() {
    const buttons = document.querySelectorAll("[data-cert-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", function () {
        buttons.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        renderCertifications(this.getAttribute("data-cert-filter"));
      });
    });
  }

  /* ------------------------------------------------------------------
     5. Contact Form Validation & Flask + MongoDB Submission
     ------------------------------------------------------------------ */
  function validateField(name, value) {
    const trimmed = value.trim();
    switch (name) {
      case "name":
        if (!trimmed) return "Full name is required.";
        if (trimmed.length < 2 || trimmed.length > 100)
          return "Name must be between 2 and 100 characters.";
        return "";
      case "email":
        if (!trimmed) return "Email address is required.";
        if (trimmed.length > 254 || !EMAIL_REGEX.test(trimmed))
          return "Please enter a valid email address.";
        return "";
      case "subject":
        if (!trimmed) return "Subject is required.";
        if (trimmed.length < 3 || trimmed.length > 150)
          return "Subject must be between 3 and 150 characters.";
        return "";
      case "message":
        if (!trimmed) return "Message is required.";
        if (trimmed.length < 10 || trimmed.length > 3000)
          return "Message must be between 10 and 3000 characters.";
        return "";
      default:
        return "";
    }
  }

  function setFieldError(input, errorMsg) {
    const feedback = document.getElementById(`${input.id}Error`);
    if (errorMsg) {
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");
      if (feedback) feedback.textContent = errorMsg;
    } else {
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
      if (feedback) feedback.textContent = "";
    }
  }

  function showFormAlert(type, message) {
    const alertBox = document.getElementById("contactFormAlert");
    if (!alertBox) return;
    alertBox.className = `alert alert-${type} d-flex align-items-start gap-2 mb-4`;
    alertBox.innerHTML = `
      <i class="bi ${type === "success" ? "bi-check-circle-fill" : "bi-exclamation-triangle-fill"} mt-1" aria-hidden="true"></i>
      <div>${escapeHtml(message)}</div>`;
    alertBox.classList.remove("d-none");
  }

  function hideFormAlert() {
    const alertBox = document.getElementById("contactFormAlert");
    if (alertBox) alertBox.classList.add("d-none");
  }

  function showToast(message, variant = "primary") {
    const toastEl = document.getElementById("portfolioToast");
    const toastBody = document.getElementById("portfolioToastBody");
    if (!toastEl || !toastBody || !window.bootstrap) return;

    toastEl.className = `toast align-items-center text-bg-${variant} border-0`;
    toastBody.textContent = message;
    window.bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3800 }).show();
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const fields = {
      name: document.getElementById("contactName"),
      email: document.getElementById("contactEmail"),
      subject: document.getElementById("contactSubject"),
      message: document.getElementById("contactMessage"),
    };
    const charCount = document.getElementById("messageCharCount");
    const submitBtn = document.getElementById("contactSubmitBtn");
    const spinner = document.getElementById("contactBtnSpinner");
    const btnText = document.getElementById("contactBtnText");

    if (fields.message && charCount) {
      fields.message.addEventListener("input", function () {
        charCount.textContent = `${this.value.length} / 3000`;
      });
    }

    Object.entries(fields).forEach(([key, input]) => {
      if (!input) return;
      input.addEventListener("blur", () => setFieldError(input, validateField(key, input.value)));
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
          setFieldError(input, validateField(key, input.value));
        }
      });
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      hideFormAlert();

      let hasError = false;
      const payload = {};

      Object.entries(fields).forEach(([key, input]) => {
        const err = validateField(key, input.value);
        setFieldError(input, err);
        if (err) hasError = true;
        payload[key] = input.value.trim();
      });

      if (hasError) {
        showFormAlert("danger", "Please review the highlighted fields before submitting.");
        return;
      }

      submitBtn.disabled = true;
      spinner.classList.remove("d-none");
      btnText.textContent = "Sending...";

      try {
        const response = await fetch(`${getApiBaseUrl()}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        let data = {};
        try {
          data = await response.json();
        } catch (_parseErr) {
          data = {};
        }

        if (!response.ok) {
          if (data.errors && typeof data.errors === "object") {
            Object.entries(data.errors).forEach(([fieldKey, msg]) => {
              if (fields[fieldKey]) setFieldError(fields[fieldKey], msg);
            });
          }
          showFormAlert(
            "danger",
            data.message || "Unable to submit your message right now. Please try again."
          );
          return;
        }

        showFormAlert(
          "success",
          data.message || "Thank you! Your message has been saved successfully."
        );
        showToast("Message sent successfully!", "success");
        form.reset();
        if (charCount) charCount.textContent = "0 / 3000";
        Object.values(fields).forEach((input) =>
          input.classList.remove("is-valid", "is-invalid")
        );
      } catch (_networkErr) {
        showFormAlert(
          "danger",
          "Could not connect to the Flask backend server. Make sure the backend is running (python app.py) and MongoDB is configured."
        );
      } finally {
        submitBtn.disabled = false;
        spinner.classList.add("d-none");
        btnText.textContent = "Send Message";
      }
    });
  }

  async function checkBackendHealth() {
    const badge = document.getElementById("backendStatusBadge");
    if (!badge) return;
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/health`);
      if (!res.ok) throw new Error("Non-200");
      const data = await res.json();
      if (data.database === "connected") {
        badge.innerHTML =
          '<span class="status-dot status-online"></span> API &amp; MongoDB Online';
      } else {
        badge.innerHTML =
          '<span class="status-dot status-warn"></span> API Online (MongoDB Offline)';
      }
    } catch (_err) {
      badge.innerHTML =
        '<span class="status-dot status-offline"></span> Backend Not Connected';
    }
  }

  /* ------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderSkills();
    initSkillFilters();

    renderProjects();
    initProjectFilters();

    renderEducation();
    initEducationEditor();

    renderCertifications();
    initCertFilters();

    initContactForm();
    checkBackendHealth();

    if (window.PortfolioAnimations) {
      window.PortfolioAnimations.init();
    }
  });
})();
