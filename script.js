const projects = [
  { artist:"ARTIST NAME", track:"TRACK TITLE", year:"2026", release:"Single release", role:"Production & vocal mixing", tags:["PROD","MIX"], cover:"img/work-01.svg", link:"#", alt:"Abstract monochrome artwork for project one" },
  { artist:"ARTIST NAME", track:"TRACK TITLE", year:"2026", release:"Single release", role:"Vocal mixing", tags:["MIX"], cover:"img/work-02.svg", link:"#", alt:"Abstract monochrome artwork for project two" },
  { artist:"ARTIST NAME", track:"TRACK TITLE", year:"2025", release:"Single release", role:"Beat production", tags:["PROD"], cover:"img/work-03.svg", link:"#", alt:"Abstract monochrome artwork for project three" },
  { artist:"ARTIST NAME", track:"TRACK TITLE", year:"2025", release:"Studio session", role:"Vocal recording", tags:["REC"], cover:"img/work-04.svg", link:"#", alt:"Abstract monochrome artwork for project four" }
];

const root = document.documentElement;
const grid = document.getElementById("projects");
const themeButton = document.getElementById("themeToggle");
const yearNode = document.getElementById("year");
yearNode.textContent = new Date().getFullYear();

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeButton.innerHTML = dark
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></svg>';
  try { localStorage.setItem("endyaudio-theme", theme); } catch {}
}

let initialTheme = "light";
try { initialTheme = localStorage.getItem("endyaudio-theme") || "light"; } catch {}
setTheme(initialTheme);
themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

function createProject(project, index) {
  const article = document.createElement("article");
  article.className = "project";
  article.style.transitionDelay = `${Math.min(index * 80, 240)}ms`;

  const media = document.createElement("a");
  media.className = "project-media";
  media.href = project.link;
  media.setAttribute("aria-label", `Open ${project.artist} — ${project.track}`);

  const image = document.createElement("img");
  image.src = project.cover;
  image.alt = project.alt;
  image.loading = index > 1 ? "lazy" : "eager";
  image.width = 1200;
  image.height = 900;

  const open = document.createElement("span");
  open.className = "project-open";
  open.setAttribute("aria-hidden", "true");
  open.innerHTML = '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  media.append(image, open);

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const topline = document.createElement("div");
  topline.className = "project-topline";
  const name = document.createElement("div");
  name.className = "project-name";
  name.textContent = `${project.artist} — ${project.track}`;
  const year = document.createElement("span");
  year.className = "project-year";
  year.textContent = project.year;
  topline.append(name, year);

  const release = document.createElement("p");
  release.className = "project-release";
  release.textContent = project.release;

  const role = document.createElement("div");
  role.className = "project-role";
  const label = document.createElement("span");
  label.className = "role-label";
  label.textContent = "MY ROLE";
  const description = document.createElement("span");
  description.className = "role-description";
  description.textContent = project.role;
  role.append(label, description);

  const tags = document.createElement("div");
  tags.className = "tags";
  project.tags.forEach((value) => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = value;
    tags.append(tag);
  });

  meta.append(topline, release, role, tags);
  article.append(media, meta);
  return article;
}

projects.forEach((project, index) => grid.append(createProject(project, index)));

const observer = new IntersectionObserver((entries, currentObserver) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".project").forEach((card) => observer.observe(card));
