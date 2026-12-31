/* ==========================================================================
   PORTFOLIO CONFIGURATION — Edit your personal details here
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  name: "Subhan Ali",
  email: "haf.subhan577683@gmail.com",
  linkedinLabel: "",
  linkedinUrl: "",
  location: "Pakistan (PKT · Remote / Global)",
  availability: "Available for Q1 2027 Retainers & Audits",
  formEndpoint: "" // Optional: paste a Formspree or Web3Forms endpoint URL for live submissions
};

/* ==========================================================================
   CASE STUDIES DATA (Replace with your verified client results)
   ========================================================================== */
const CASE_STUDIES = [
  {
    id: "saas-outbound",
    category: "outreach",
    categoryLabel: "Cold Outreach",
    duration: "90 Days",
    title: "Scaling a B2B SaaS outbound engine from zero to 38 SQL demos/month",
    client: "Series A Logistics SaaS · US & UK Mid-Market (Sample)",
    summary: "Replaced ad-hoc SDR blasts with a verified multi-domain cold email system powered by hiring-trigger segmentation and plain-text copy.",
    kpis: [
      { value: "38/mo", label: "Qualified Demos" },
      { value: "6.2%", label: "Reply Rate" },
      { value: "41%", label: "Positive Sentiment" }
    ],
    challenge: "The internal team was sending 500+ generic emails a day from their primary domain. Reply rates had collapsed below 0.7%, sales reps were chasing dead leads, and domain reputation warnings began appearing in Google Postmaster Tools.",
    approach: [
      "Provisioned 4 secondary sending domains with strict SPF, DKIM, and DMARC records and ran a 21-day warmup ramp.",
      "Built a Clay + Apollo enrichment workflow targeting VPs of Operations actively hiring supply-chain coordinators.",
      "Wrote a 4-step plain-text sequence under 75 words per email with zero tracking pixels or spam-trigger links.",
      "Managed daily unified inbox triage, booking qualified prospects directly onto AE calendars within 45 minutes."
    ],
    deliverable: "Resulted in $420K+ in attributed pipeline over 90 days while lowering hard bounce rate from 7.4% to 0.5%."
  },
  {
    id: "founder-inbox-zero",
    category: "management",
    categoryLabel: "Email Management",
    duration: "Ongoing · 6 Mos",
    title: "Executive Inbox Zero system saving a busy founder 11+ hours every week",
    client: "B2B Advisory Firm · Managing Partner (Sample)",
    summary: "Transformed a 180-email/day backlog into a calm, triaged workflow with documented SOPs, smart routing, and a consistent under-2-hour SLA.",
    kpis: [
      { value: "11 hrs", label: "Saved Weekly" },
      { value: "99.1%", label: "Inbox Zero Rate" },
      { value: "< 2 hrs", label: "Response SLA" }
    ],
    challenge: "Investor updates, client escalations, vendor pitches, and calendar requests were all colliding in one unorganized inbox. Important client threads regularly slipped for 3–5 days, creating friction and late-night catch-up stress.",
    approach: [
      "Audited 30 days of inbox history to design 8 action-based labels, automated newsletter routing, and unsubscribe sweeps.",
      "Built a Notion response playbook capturing the founder's tone for scheduling, pricing nudges, introductions, and polite declines.",
      "Implemented twice-daily triage blocks plus a 5-line end-of-day Slack digest flagging only high-priority decisions.",
      "Synced active client threads and warm referrals straight into HubSpot so zero follow-ups fell through the cracks."
    ],
    deliverable: "Daily unread action items dropped from 180+ to fewer than 15, restoring focused deep-work mornings for the founder."
  },
  {
    id: "deliverability-rescue",
    category: "deliverability",
    categoryLabel: "Deliverability",
    duration: "21 Days",
    title: "Rescuing a burned sender domain from 62% spam placement to 97.8% inbox",
    client: "Boutique Recruiting Agency · 12 Consultants (Sample)",
    summary: "Diagnosed missing DMARC enforcement, unverified lists, and aggressive follow-up cadence — rebuilding trust across Google and Outlook inboxes.",
    kpis: [
      { value: "97.8%", label: "Inbox Placement" },
      { value: "0.4%", label: "Bounce Rate" },
      { value: "21 days", label: "Full Recovery" }
    ],
    challenge: "Even warm candidate follow-ups and invoice emails were landing in clients' spam folders after a heavy cold campaign spike triggered domain-level filtering on Google Workspace.",
    approach: [
      "Paused high-volume sends immediately and audited MX, SPF, DKIM, DMARC, and custom tracking domain alignment.",
      "Scrubbed 18,400 legacy contacts via MillionVerifier and implemented an automated suppression list for catch-all bounces.",
      "Replaced heavy HTML signatures and PDF attachments with lightweight plain-text templates.",
      "Executed a staged warm-send ramp monitored daily via seed tests and Google Postmaster Tools."
    ],
    deliverable: "Restored primary-tab delivery to 97.8% on Gmail and 96.1% on Microsoft 365, doubling candidate interview response rates."
  },
  {
    id: "lifecycle-retention",
    category: "management",
    categoryLabel: "Email Management",
    duration: "120 Days",
    title: "Revitalizing subscriber retention & newsletter operations for a B2B media brand",
    client: "Fintech Intelligence Newsletter · 28K List (Sample)",
    summary: "Rebuilt segmentation, sunset unengaged contacts, and established a clean weekly editorial QA workflow that doubled real human engagement.",
    kpis: [
      { value: "44.2%", label: "Avg. Open Rate" },
      { value: "4.9%", label: "Click-Through" },
      { value: "+19%", label: "Sponsor Revenue" }
    ],
    challenge: "Open rates had stagnated at 21% despite strong content. The list hadn't been cleaned in two years, sends went out on inconsistent schedules, and sponsor placements lacked reliable click attribution.",
    approach: [
      "Designed a 3-email re-engagement sequence and sunset 5,200 dormant records to improve overall domain engagement ratio.",
      "Segmented subscribers by role and reading behavior to deliver targeted sponsor briefs and renewal reminders.",
      "Created a pre-send QA checklist covering rendering across mobile/dark mode, UTM tracking, links, and plain-text fallbacks.",
      "Delivered monthly cohort performance dashboards tied directly to renewal and sponsorship KPIs."
    ],
    deliverable: "Lifted open rates from 21% to 44.2%, cut unsubscribes by 38%, and supported a 19% increase in quarterly sponsorship revenue."
  }
];

/* ==========================================================================
   SAMPLE EMAIL COPY TEMPLATES
   ========================================================================== */
const EMAIL_TEMPLATES = {
  opener: {
    category: "OUTBOUND SEQUENCE · STEP 1",
    to: "VP of Operations <maya@northstar-logistics.example>",
    subject: "Q1 carrier onboarding at Northstar",
    body: `Hi Maya,

Noticed Northstar is hiring two carrier operations specialists in Chicago — usually a sign onboarding volume is climbing faster than spreadsheets can comfortably handle.

We recently helped a similar mid-market 3PL cut carrier verification time from 4 days to under 6 hours without adding headcount.

Would it be useful if I sent over a 2-minute breakdown of the exact checklist they used?

Best,
Subhan`,
    notes: [
      "Opens with a verified, specific trigger (hiring signal) rather than fake flattery.",
      "Under 70 words — readable on a phone screen in under 10 seconds.",
      "Uses a soft, interest-based CTA instead of asking for a 30-minute call immediately.",
      "Zero links, images, or attachments to maximize primary inbox placement."
    ]
  },
  followup: {
    category: "OUTBOUND SEQUENCE · STEP 2",
    to: "VP of Operations <maya@northstar-logistics.example>",
    subject: "Re: Q1 carrier onboarding at Northstar",
    body: `Hi Maya,

Bumping this briefly in case it got buried in Monday triage.

One quick stat that stood out from the team we worked with: moving document chasing out of email threads dropped their stalled onboarding rate by 34% in the first month.

Happy to share the one-page workflow doc here if it's relevant to your Q1 targets — no pitch deck attached.

Best,
Subhan`,
    notes: [
      "Replies directly in the same thread to retain context and familiarity.",
      "Leads with a concrete operational insight instead of saying \"just checking in.\"",
      "Low-pressure framing reduces spam complaints and earns positive \"send it over\" replies.",
      "Keeps tone peer-to-peer, calm, and respectful of the reader's time."
    ]
  },
  breakup: {
    category: "OUTBOUND SEQUENCE · STEP 4",
    to: "VP of Operations <maya@northstar-logistics.example>",
    subject: "Re: Q1 carrier onboarding at Northstar",
    body: `Hi Maya,

I'll assume carrier onboarding isn't a top priority this quarter, so I won't crowd your inbox further.

If things heat up before peak season and you want to revisit cutting manual follow-ups, just reply \"later\" and I'll drop the checklist straight over.

Wishing the team a smooth Q1,
Subhan`,
    notes: [
      "Protects sender reputation by gracefully closing loops instead of nagging.",
      "No guilt-tripping or gimmicky \"should I call the police?\" breakup lines.",
      "One-word reply cue (\"later\") lowers cognitive friction dramatically.",
      "Leaves a positive, brand-safe final impression for future timing."
    ]
  },
  triage: {
    category: "EXECUTIVE INBOX MANAGEMENT · REPLY",
    to: "David Kim <david@summitpartners.example>",
    subject: "Re: Partnership review & next week's agenda",
    body: `Hi David,

Thanks for sending the revised scope over. Elena asked me to confirm receipt and get next week's review on the books so nothing waits on her travel schedule.

Could either of these 30-minute windows work on your end?
• Tuesday, Jan 12 at 10:30 AM CST
• Wednesday, Jan 13 at 2:00 PM CST

I've also pulled the Q4 usage notes into our shared doc ahead of the call. Once you confirm a slot, I'll send the calendar invite with the agenda attached.

Warmly,
Subhan
Executive Operations, on behalf of Elena`,
    notes: [
      "Proactively clarifies who is replying and why — building immediate trust with VIP contacts.",
      "Eliminates back-and-forth by offering two specific time slots with time zone included.",
      "Confirms prep work is already handled, elevating the executive's perceived responsiveness.",
      "Clean bullet formatting makes scanning effortless for busy decision-makers."
    ]
  }
};

/* ==========================================================================
   INITIALIZATION & INTERACTIVITY
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  setupHeaderAndNav();
  setupSnapshotToggle();
  renderCaseStudies("all");
  setupCaseFilters();
  setupCaseModal();
  setupPlaybooks();
  setupCopyButtons();
  setupContactForm();
  setupScrollReveal();
});

function applyConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (PORTFOLIO_CONFIG[key]) {
      el.textContent = PORTFOLIO_CONFIG[key];
    }
  });

  if (PORTFOLIO_CONFIG.name) {
    document.title = `${PORTFOLIO_CONFIG.name} — Email Outreach & Management Specialist`;
    const initials = PORTFOLIO_CONFIG.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("");
    if (initials) {
      document.querySelectorAll(".brand-mark, .avatar-monogram").forEach((el) => {
        el.textContent = initials;
      });
    }
  }

  const emailLink = document.getElementById("contact-email-link");
  if (emailLink && PORTFOLIO_CONFIG.email) {
    emailLink.href = `mailto:${PORTFOLIO_CONFIG.email}`;
  }

  const linkedinEl = document.querySelector('[data-config="linkedinLabel"]');
  if (linkedinEl && PORTFOLIO_CONFIG.linkedinUrl) {
    linkedinEl.href = PORTFOLIO_CONFIG.linkedinUrl;
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function setupHeaderAndNav() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      mobileNav.setAttribute("aria-hidden", String(!open));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        mobileNav.setAttribute("aria-hidden", "true");
      });
    });
  }
}

function setupSnapshotToggle() {
  const buttons = document.querySelectorAll("[data-snapshot]");
  const panels = {
    outreach: document.getElementById("snapshot-outreach"),
    management: document.getElementById("snapshot-management")
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-snapshot");
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      Object.entries(panels).forEach(([key, panel]) => {
        if (panel) panel.classList.toggle("is-hidden", key !== target);
      });
    });
  });
}

function renderCaseStudies(filter) {
  const grid = document.getElementById("cases-grid");
  if (!grid) return;

  const items = filter === "all"
    ? CASE_STUDIES
    : CASE_STUDIES.filter((c) => c.category === filter);

  grid.innerHTML = items.map((item) => `
    <button type="button" class="case-card" data-case-id="${item.id}" aria-label="Read case study: ${item.title}">
      <div class="case-head">
        <span class="badge">${item.categoryLabel}</span>
        <span class="mono-label">${item.duration}</span>
      </div>
      <h3>${item.title}</h3>
      <p class="case-summary">${item.summary}</p>
      <div class="case-kpi-row">
        ${item.kpis.map((kpi) => `
          <div>
            <div class="case-kpi-val">${kpi.value}</div>
            <div class="case-kpi-label">${kpi.label}</div>
          </div>
        `).join("")}
      </div>
      <span class="case-cta">Read full breakdown →</span>
    </button>
  `).join("");

  grid.querySelectorAll(".case-card").forEach((card) => {
    card.addEventListener("click", () => {
      openCaseModal(card.getAttribute("data-case-id"));
    });
  });
}

function setupCaseFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderCaseStudies(filter);
    });
  });
}

function setupCaseModal() {
  const backdrop = document.getElementById("case-modal");
  const closeBtn = document.getElementById("modal-close");
  const dismissBtn = document.getElementById("modal-dismiss");
  const ctaLink = document.getElementById("modal-cta");

  if (!backdrop) return;

  const closeModal = () => {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  closeBtn?.addEventListener("click", closeModal);
  dismissBtn?.addEventListener("click", closeModal);
  ctaLink?.addEventListener("click", closeModal);

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function openCaseModal(caseId) {
  const item = CASE_STUDIES.find((c) => c.id === caseId);
  const backdrop = document.getElementById("case-modal");
  if (!item || !backdrop) return;

  document.getElementById("modal-category").textContent = item.categoryLabel;
  document.getElementById("modal-duration").textContent = item.duration;
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-client").textContent = item.client;
  document.getElementById("modal-challenge").textContent = item.challenge;
  document.getElementById("modal-deliverable").textContent = item.deliverable;

  document.getElementById("modal-metrics").innerHTML = item.kpis.map((kpi) => `
    <div>
      <div class="case-kpi-val">${kpi.value}</div>
      <div class="case-kpi-label">${kpi.label}</div>
    </div>
  `).join("");

  document.getElementById("modal-approach").innerHTML = item.approach
    .map((step) => `<li>${step}</li>`)
    .join("");

  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function setupPlaybooks() {
  const tabs = document.querySelectorAll(".playbook-tab");

  const renderTemplate = (key) => {
    const tpl = EMAIL_TEMPLATES[key];
    if (!tpl) return;
    document.getElementById("tpl-category").textContent = tpl.category;
    document.getElementById("tpl-to").textContent = tpl.to;
    document.getElementById("tpl-subject").textContent = tpl.subject;
    document.getElementById("tpl-body").textContent = tpl.body;
    document.getElementById("tpl-notes").innerHTML = tpl.notes
      .map((note) => `<li>${note}</li>`)
      .join("");
  };

  renderTemplate("opener");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-template");
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderTemplate(key);
    });
  });
}

function setupCopyButtons() {
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyTemplateBtn = document.getElementById("copy-template-btn");

  copyEmailBtn?.addEventListener("click", () => {
    copyText(PORTFOLIO_CONFIG.email, "Email address copied!");
  });

  copyTemplateBtn?.addEventListener("click", () => {
    const subject = document.getElementById("tpl-subject")?.textContent || "";
    const body = document.getElementById("tpl-body")?.textContent || "";
    copyText(`Subject: ${subject}\n\n${body}`, "Email template copied!");
  });
}

function copyText(text, successMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(
      () => showToast(successMsg),
      () => fallbackCopy(text, successMsg)
    );
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch {
    showToast("Could not copy — please select manually.");
  }
  ta.remove();
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.classList.remove("is-error");

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const service = form.service.value;
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill in your name, email, and project details.";
      statusEl.classList.add("is-error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.textContent = "Please enter a valid work email address.";
      statusEl.classList.add("is-error");
      return;
    }

    if (PORTFOLIO_CONFIG.formEndpoint) {
      try {
        statusEl.textContent = "Sending...";
        const res = await fetch(PORTFOLIO_CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, service, message })
        });
        if (!res.ok) throw new Error("Network response error");
        statusEl.textContent = `Thanks, ${name}! Your inquiry regarding ${service} has been sent.`;
        form.reset();
        showToast("Inquiry sent successfully!");
      } catch {
        statusEl.textContent = "Something went wrong sending the form. Please email directly.";
        statusEl.classList.add("is-error");
      }
      return;
    }

    statusEl.textContent = `Thanks, ${name}! Preview confirmed for "${service}" inquiry (connect a form endpoint in script.js for live delivery).`;
    form.reset();
    showToast("Demo inquiry recorded!");
  });
}

function setupScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}
