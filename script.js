const projects = [
  {
    id: 1, artist: "ICEGERGERT", track: "Глаз Бога", year: "2026", release: "Album · 13 tracks",
    role: "Beat production — 3 tracks", tags: ["PROD"],
    cover: "https://images.genius.com/8536dfe13045e4ff39adc2ef389e5b0d.1000x1000x1.png",
    link: "https://band.link/xqRSs", alt: "Обложка альбома ICEGERGERT — Глаз Бога",
    tracks: [
      { title: "Маршал", artists: "ICEGERGERT", genius: "https://genius.com/search?q=ICEGERGERT%20%D0%9C%D0%B0%D1%80%D1%88%D0%B0%D0%BB" },
      { title: "Попадаю в цель", artists: "ICEGERGERT, JEEMBO", genius: "https://genius.com/search?q=ICEGERGERT%20%D0%9F%D0%BE%D0%BF%D0%B0%D0%B4%D0%B0%D1%8E%20%D0%B2%20%D1%86%D0%B5%D0%BB%D1%8C" },
      { title: "Бардак", artists: "ICEGERGERT, Boulevard Depo", genius: "https://genius.com/search?q=ICEGERGERT%20%D0%91%D0%B0%D1%80%D0%B4%D0%B0%D0%BA" }
    ],
    platforms: [
      { name: "Spotify", url: "https://open.spotify.com/album/3Ku3iyowXemmoTzijZe91l" },
      { name: "Яндекс Музыка", url: "https://music.yandex.ru/album/40626387" },
      { name: "VK Музыка", url: "https://band.link/xqRSs" },
      { name: "YouTube Music", url: "https://music.youtube.com/playlist?list=OLAK5uy_nwb1ERJ3FRXQ3Dz1SN_rmhq1aopcTn3LU" }
    ]
  },
  { id: 2, artist: "ARTIST NAME", track: "TRACK TITLE", year: "2026", release: "Single release", role: "Vocal mixing", tags: ["MIX"], cover: "img/work-02.svg", link: "", alt: "Abstract monochrome artwork for project two" },
  { id: 3, artist: "ARTIST NAME", track: "TRACK TITLE", year: "2025", release: "Single release", role: "Beat production", tags: ["PROD"], cover: "img/work-03.svg", link: "", alt: "Abstract monochrome artwork for project three" },
  { id: 4, artist: "ARTIST NAME", track: "TRACK TITLE", year: "2025", release: "Studio session", role: "Vocal recording", tags: ["REC"], cover: "img/work-04.svg", link: "", alt: "Abstract monochrome artwork for project four" }
];

const root = document.documentElement;
const grid = document.getElementById("projects");
const themeButton = document.getElementById("themeToggle");
const dialog = document.getElementById("projectDialog");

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

function makeTag(value) {
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = value;
  return tag;
}

function openProject(project) {
  const image = document.getElementById("dialogImage");
  image.src = project.cover;
  image.alt = project.alt;
  document.getElementById("dialogTitle").textContent = `${project.artist} — ${project.track}`;
  document.getElementById("dialogEyebrow").textContent = `PROJECT / ${String(project.id).padStart(2, "0")} · ${project.year}`;
  document.getElementById("dialogRelease").textContent = project.release;
  document.getElementById("dialogRole").textContent = project.role;

  const tags = document.getElementById("dialogTags");
  tags.replaceChildren(...project.tags.map(makeTag));

  const link = document.getElementById("dialogLink");
  link.hidden = !project.link;
  link.href = project.link || "#";

  const platforms = document.getElementById("dialogPlatforms");
  platforms.replaceChildren(...(project.platforms || []).map(item => {
    const a = document.createElement("a");
    a.href = item.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = item.name + " ↗";
    return a;
  }));
  document.getElementById("dialogPlatformsWrap").hidden = !(project.platforms && project.platforms.length);

  const trackList = document.getElementById("dialogTracks");
  trackList.replaceChildren(...(project.tracks || []).map((track, i) => {
    const row = document.createElement("div"); row.className = "dialog-track";
    const number = document.createElement("span"); number.className = "dialog-track-number"; number.textContent = String(i + 1).padStart(2, "0");
    const info = document.createElement("div"); info.className = "dialog-track-info";
    const title = document.createElement("strong"); title.textContent = track.title;
    const artists = document.createElement("span"); artists.textContent = track.artists;
    info.append(title, artists);
    const genius = document.createElement("a"); genius.href = track.genius; genius.target = "_blank"; genius.rel = "noopener noreferrer"; genius.textContent = "Genius ↗";
    row.append(number, info, genius);
    return row;
  }));
  document.getElementById("dialogTracksWrap").hidden = !(project.tracks && project.tracks.length);
  dialog.showModal();
}

function createProject(project, index) {
  const article = document.createElement("article");
  article.className = "project";
  article.style.setProperty("--card-index", index);

  const button = document.createElement("button");
  button.className = "project-media";
  button.type = "button";
  button.setAttribute("aria-label", `Подробнее: ${project.artist} — ${project.track}`);

  const image = document.createElement("img");
  image.src = project.cover;
  image.alt = project.alt;
  image.loading = index > 1 ? "lazy" : "eager";
  image.onerror = () => {
    image.onerror = null;
    image.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 450'%3E%3Crect width='600' height='450' fill='%23232323'/%3E%3Ctext x='50%25' y='50%25' fill='%23aaaaaa' font-family='Arial' font-size='24' text-anchor='middle' dominant-baseline='middle'%3EENDYAUDIO%3C/text%3E%3C/svg%3E";
  };

  const open = document.createElement("span");
  open.className = "project-open";
  open.setAttribute("aria-hidden", "true");
  open.textContent = "↗";
  button.append(image, open);
  button.addEventListener("click", () => openProject(project));

  const meta = document.createElement("div"); meta.className = "project-meta";
  const top = document.createElement("div"); top.className = "project-topline";
  const name = document.createElement("h3"); name.className = "project-name"; name.textContent = `${project.artist} — ${project.track}`;
  const year = document.createElement("span"); year.className = "project-year"; year.textContent = project.year;
  top.append(name, year);
  const release = document.createElement("p"); release.className = "project-release"; release.textContent = project.release;
  const role = document.createElement("p"); role.className = "project-role";
  const label = document.createElement("span"); label.className = "role-label"; label.textContent = "MY ROLE";
  const description = document.createElement("span"); description.className = "role-description"; description.textContent = project.role;
  role.append(label, description);
  const tags = document.createElement("div"); tags.className = "tags";
  project.tags.forEach(tag => tags.append(makeTag(tag)));
  meta.append(top, release, role, tags);
  article.append(button, meta);
  return article;
}

function renderProjects() {
  if (!grid) return;
  grid.replaceChildren(...projects.map((project, index) => createProject(project, index)));
}

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && dialog.open) dialog.close();
});

renderProjects();
