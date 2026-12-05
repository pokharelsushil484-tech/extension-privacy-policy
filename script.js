  /* ====== EDIT ONLY THIS BLOCK ====== */
  const CONFIG = {
    extension: "Profile Site Pro",
    developer: "Sushil Pokhrel Technology",
    email: "contact@sushilpokharel00.com.np",  // developer email (create this mailbox on your domain)
    website: "https://www.sushilpokharel00.com.np",
    lastUpdated: "2026-12-04",              // YYYY-MM-DD, change when you update the policy
    permissions: [                          // <- match your manifest.json
      ["storage", "Saves your settings locally in your browser."],
      ["activeTab", "Lets the Extension work on the page you are currently viewing, only when you use it."]
    ]
  };
  /* ================================== */

  document.querySelectorAll("[data-cfg]").forEach(el => { el.textContent = CONFIG[el.dataset.cfg]; });
  document.title = "Privacy Policy – " + CONFIG.extension;

  const d = new Date(CONFIG.lastUpdated + "T00:00:00");
  document.getElementById("updated").textContent = d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  document.getElementById("year").textContent = new Date().getFullYear();

  const mail = document.getElementById("email-link");
  mail.href = "mailto:" + CONFIG.email; mail.textContent = CONFIG.email;
  const site = document.getElementById("site-link");
  site.href = CONFIG.website; site.textContent = CONFIG.website.replace(/^https?:\/\//, "");

  const rows = document.getElementById("perm-rows");
  CONFIG.permissions.forEach(([name, why]) => {
    const tr = document.createElement("tr");
    const a = document.createElement("td"); const code = document.createElement("code"); code.textContent = name; a.appendChild(code);
    const b = document.createElement("td"); b.textContent = why;
    tr.append(a, b); rows.appendChild(tr);
  });

  const toc = document.getElementById("toc");
  const links = [];
  document.querySelectorAll("main section").forEach(sec => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + sec.id; a.textContent = sec.querySelector("h2").textContent;
    li.appendChild(a); toc.appendChild(li); links.push(a);
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-20% 0px -70% 0px" });
  document.querySelectorAll("main section").forEach(s => obs.observe(s));
