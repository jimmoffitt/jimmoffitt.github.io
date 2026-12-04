/* Shared by index.html and writings.html: the top nav (page links + theme switch) and the closing footer.
   Edit the links here once and both pages pick them up. */
{
  const page = document.body.dataset.page;   /* "projects" or "writing" */

  /* ---- top nav ---- */
  const nav = document.getElementById("topnav");
  if (nav) {
    nav.innerHTML = `
      <a href="./"${page === "projects" ? ' aria-current="page"' : ""}>Projects</a>
      <a href="writings.html"${page === "writing" ? ' aria-current="page"' : ""}>Writing</a>
      <button type="button" class="theme" id="theme"></button>`;
  }

  /* Theme switch: Auto (follow the system) → Light → Dark, remembered per visitor */
  const THEMES = { auto: ["◐", "Auto"], light: ["☀", "Light"], dark: ["☾", "Dark"] };
  const themeBtn = document.getElementById("theme");
  const showTheme = () => {
    const t = document.documentElement.dataset.theme || "auto", [icon, label] = THEMES[t];
    themeBtn.innerHTML = `<i aria-hidden="true">${icon}</i>${label}`;
    themeBtn.setAttribute("aria-label", `Colour theme: ${label}. Click to change.`);
  };
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const order = ["auto", "light", "dark"], cur = document.documentElement.dataset.theme || "auto";
      const next = order[(order.indexOf(cur) + 1) % order.length];
      if (next === "auto") delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = next;
      try { next === "auto" ? localStorage.removeItem("theme") : localStorage.setItem("theme", next); } catch (e) {}
      showTheme();
    });
    showTheme();
  }

  /* ---- closing footer ---- */
  const foot = document.getElementById("site-footer");
  if (foot) {
    const other = page === "writing"
      ? `<li><a href="./">Projects<span>the full project history</span></a></li>`
      : `<li><a href="writings.html">Writing<span>posts, docs and tutorials</span></a></li>`;
    foot.innerHTML = `<div class="in">
      <div>
        <h2>Have something to prototype?</h2>
        <p>I'm interested in project-based work. Prototyping, proof-of-concepts, and new product testing are my specialties. APIs, and the partners and developers who rely on them, have been a consistent focus, along with real-time data streaming, event-driven architectures, early-warning systems, and social and weather data.</p>
      </div>
      <ul>
        <li><a href="https://www.linkedin.com/in/jimmoffitt/" target="_blank" rel="noopener">LinkedIn<span>jimmoffitt</span></a></li>
        <li><a href="https://bsky.app/profile/snowman.bsky.social" target="_blank" rel="noopener">Bluesky<span>@snowman.bsky.social</span></a></li>
        <li><a href="https://github.com/jimmoffitt" target="_blank" rel="noopener">GitHub<span>jimmoffitt</span></a></li>
        ${other}
      </ul>
      <small>Jim Moffitt</small>
    </div>`;
  }
}
