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
        <h2>Let's work on something</h2>
        <p>I'm interested in project-based work: designing and building APIs and helping partners and developers use those APIs. Areas of focus: real-time data streaming, event-driven architectures, early-warning systems, and working with social and weather data.</p>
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
