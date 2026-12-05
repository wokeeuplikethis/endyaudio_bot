const DATA={
prod:[
{cover:"img/cover-prod-1.svg",artist:"YOUR ARTIST",track:"Midnight Drive",platforms:[{label:"Spotify",href:"https://open.spotify.com/"},{label:"Apple",href:"https://music.apple.com/"},{label:"SC",href:"https://soundcloud.com/"}]},
{cover:"img/cover-prod-2.svg",artist:"ANOTHER NAME",track:"No Signal",platforms:[{label:"YouTube",href:"https://youtube.com/"},{label:"SC",href:"https://soundcloud.com/"}]}
],
mix:[
{cover:"img/cover-mix-1.svg",artist:"ARTIST ONE",track:"After Hours",platforms:[{label:"Spotify",href:"https://open.spotify.com/"},{label:"Apple",href:"https://music.apple.com/"},{label:"YouTube",href:"https://youtube.com/"}]},
{cover:"img/cover-mix-2.svg",artist:"ARTIST TWO",track:"Cold Summer",platforms:[{label:"SC",href:"https://soundcloud.com/"},{label:"YouTube",href:"https://youtube.com/"}]}
]};
const root=document.documentElement,morph=document.getElementById("morph"),results=document.getElementById("results"),buttons=[...document.querySelectorAll(".segment")],reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeKind=null,busy=false,timers=[];
document.getElementById("year").textContent=new Date().getFullYear();
function applyTheme(theme){
root.dataset.theme=theme;
const dark=theme==="dark";
document.getElementById("themeIcon").innerHTML=dark?'<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
document.getElementById("themeToggle").setAttribute("aria-label",dark?"Включить светлую тему":"Включить тёмную тему");
try{localStorage.setItem("sound-card-theme",theme)}catch(e){}
}
let savedTheme="light";try{savedTheme=localStorage.getItem("sound-card-theme")||"light"}catch(e){}
applyTheme(savedTheme);
document.getElementById("themeToggle").addEventListener("click",()=>applyTheme(root.dataset.theme==="dark"?"light":"dark"));
function clearTimers(){timers.forEach(clearTimeout);timers=[]}
function setPressed(kind){buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.kind===kind)))}
function renderCards(kind){
results.replaceChildren();
DATA[kind].forEach((item,index)=>{
const card=document.createElement("article");card.className="track-card";card.style.animationDelay=(index*.06)+"s";
const cover=document.createElement("img");cover.className="cover";cover.src=item.cover;cover.alt="Обложка: "+item.artist+" — "+item.track;cover.width=66;cover.height=66;
const info=document.createElement("div");info.className="track-info";
const line=document.createElement("div");line.className="artist-line";
const artist=document.createElement("div");artist.className="artist";artist.textContent=item.artist;
const tag=document.createElement("span");tag.className="tag";tag.textContent=kind==="prod"?"PROD":"MIX";
const track=document.createElement("p");track.className="track";track.textContent=item.track;
const links=document.createElement("div");links.className="platforms";
item.platforms.forEach(p=>{const a=document.createElement("a");a.className="chip";a.textContent=p.label;a.href=p.href;a.target="_blank";a.rel="noopener noreferrer";links.append(a)});
line.append(artist,tag);info.append(line,track,links);card.append(cover,info);results.append(card);
});
}
function resetMorph(){morph.classList.remove("is-morphing","show-loader","show-success","is-collapsing")}
function chooseKind(kind){
if(busy||kind===activeKind)return;
activeKind=kind;busy=true;clearTimers();setPressed(kind);results.replaceChildren();
if(reduced){renderCards(kind);busy=false;return}
resetMorph();requestAnimationFrame(()=>requestAnimationFrame(()=>morph.classList.add("is-morphing")));
timers.push(setTimeout(()=>morph.classList.add("show-loader"),250));
timers.push(setTimeout(()=>{morph.classList.remove("show-loader");morph.classList.add("show-success")},1400));
timers.push(setTimeout(()=>{morph.classList.remove("show-success");morph.classList.add("is-collapsing")},2000));
timers.push(setTimeout(()=>{renderCards(kind);resetMorph();busy=false},2500));
}
buttons.forEach(b=>b.addEventListener("click",()=>chooseKind(b.dataset.kind)));
