const projects = [
  { id:1, artist:"ARTIST NAME", track:"TRACK TITLE", year:"2026", release:"Single release", role:"Production & vocal mixing", tags:["PROD","MIX"], cover:"img/work-01.svg", link:"", alt:"Abstract monochrome artwork for project one" },
  { id:2, artist:"ARTIST NAME", track:"TRACK TITLE", year:"2026", release:"Single release", role:"Vocal mixing", tags:["MIX"], cover:"img/work-02.svg", link:"", alt:"Abstract monochrome artwork for project two" },
  { id:3, artist:"ARTIST NAME", track:"TRACK TITLE", year:"2025", release:"Single release", role:"Beat production", tags:["PROD"], cover:"img/work-03.svg", link:"", alt:"Abstract monochrome artwork for project three" },
  { id:4, artist:"ARTIST NAME", track:"TRACK TITLE", year:"2025", release:"Studio session", role:"Vocal recording", tags:["REC"], cover:"img/work-04.svg", link:"", alt:"Abstract monochrome artwork for project four" }
];

const root=document.documentElement;
const grid=document.getElementById("projects");
const themeButton=document.getElementById("themeToggle");
const search=document.getElementById("projectSearch");
const sort=document.getElementById("sortProjects");
const count=document.getElementById("projectCount");
const empty=document.getElementById("emptyState");
const dialog=document.getElementById("projectDialog");
const yearNode=document.getElementById("year");
yearNode.textContent=new Date().getFullYear();

function setTheme(theme){
  root.dataset.theme=theme;
  const dark=theme==="dark";
  themeButton.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");
  themeButton.innerHTML=dark
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/></svg>';
  try{localStorage.setItem("endyaudio-theme",theme)}catch{}
}
let initialTheme="light";
try{initialTheme=localStorage.getItem("endyaudio-theme")||"light"}catch{}
setTheme(initialTheme);
themeButton.addEventListener("click",()=>setTheme(root.dataset.theme==="dark"?"light":"dark"));

function makeTag(value){
  const tag=document.createElement("span");
  tag.className="tag";
  tag.textContent=value;
  return tag;
}
function openProject(project){
  document.getElementById("dialogImage").src=project.cover;
  document.getElementById("dialogImage").alt=project.alt;
  document.getElementById("dialogTitle").textContent=`${project.artist} — ${project.track}`;
  document.getElementById("dialogEyebrow").textContent=`PROJECT / ${String(project.id).padStart(2,"0")} · ${project.year}`;
  document.getElementById("dialogRelease").textContent=project.release;
  document.getElementById("dialogRole").textContent=project.role;
  const tags=document.getElementById("dialogTags");
  tags.replaceChildren(...project.tags.map(makeTag));
  const link=document.getElementById("dialogLink");
  link.hidden=!project.link;
  link.href=project.link||"#";
  dialog.showModal();
}
function createProject(project,index){
  const article=document.createElement("article");
  article.className="project";
  article.style.transitionDelay=`${Math.min(index*65,260)}ms`;
  const button=document.createElement("button");
  button.className="project-media";
  button.type="button";
  button.setAttribute("aria-label",`Подробнее: ${project.artist} — ${project.track}`);
  const image=document.createElement("img");
  image.src=project.cover; image.alt=project.alt; image.loading=index>1?"lazy":"eager";
  const open=document.createElement("span");
  open.className="project-open"; open.setAttribute("aria-hidden","true"); open.textContent="↗";
  button.append(image,open);
  button.addEventListener("click",()=>openProject(project));

  const meta=document.createElement("div"); meta.className="project-meta";
  const top=document.createElement("div"); top.className="project-topline";
  const name=document.createElement("h3"); name.className="project-name"; name.textContent=`${project.artist} — ${project.track}`;
  const year=document.createElement("span"); year.className="project-year"; year.textContent=project.year;
  top.append(name,year);
  const release=document.createElement("p"); release.className="project-release"; release.textContent=project.release;
  const role=document.createElement("p"); role.className="project-role";
  const label=document.createElement("span"); label.className="role-label"; label.textContent="MY ROLE";
  const description=document.createElement("span"); description.className="role-description"; description.textContent=project.role;
  role.append(label,description);
  const tags=document.createElement("div"); tags.className="tags"; project.tags.forEach(tag=>tags.append(makeTag(tag)));
  meta.append(top,release,role,tags); article.append(button,meta);
  return article;
}
function renderProjects(){
  const query=search.value.trim().toLowerCase();
  let filtered=projects.filter(p=>[p.artist,p.track,p.year,p.release,p.role,...p.tags].join(" ").toLowerCase().includes(query));
  if(sort.value==="oldest") filtered.sort((a,b)=>a.year.localeCompare(b.year)||a.id-b.id);
  else if(sort.value==="az") filtered.sort((a,b)=>`${a.artist} ${a.track}`.localeCompare(`${b.artist} ${b.track}`));
  else filtered.sort((a,b)=>b.year.localeCompare(a.year)||a.id-b.id);
  grid.replaceChildren(...filtered.map(createProject));
  count.textContent=String(filtered.length).padStart(2,"0");
  empty.hidden=filtered.length!==0;
  grid.hidden=filtered.length===0;
  observeCards();
}
let observer;
function observeCards(){
  if(observer) observer.disconnect();
  if(!("IntersectionObserver" in window)){document.querySelectorAll(".project").forEach(c=>c.classList.add("is-visible"));return}
  observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target)}
  }),{threshold:.08});
  document.querySelectorAll(".project").forEach(card=>observer.observe(card));
}
search.addEventListener("input",renderProjects);
sort.addEventListener("change",renderProjects);
document.getElementById("clearSearch").addEventListener("click",()=>{search.value="";renderProjects();search.focus()});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});
document.addEventListener("keydown",event=>{
  if(event.key==="/" && !dialog.open && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)){event.preventDefault();search.focus()}
  if(event.key==="Escape" && dialog.open)dialog.close();
});
renderProjects();