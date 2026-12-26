const ids=["eventUrl","cinema","showDate","showTime","releaseAt","preferredSeats","backupSeats"];
const el=id=>document.getElementById(id);
function load(){for(const id of ids){el(id).value=localStorage.getItem("bms_"+id)||"";} updateCountdown();}
function save(){for(const id of ids){localStorage.setItem("bms_"+id,el(id).value.trim());}el("saveStatus").textContent="Saved on this device.";}
el("saveBtn").addEventListener("click",save);
el("openBtn").addEventListener("click",()=>{save();let u=el("eventUrl").value.trim();if(!u)u="https://in.bookmyshow.com/";try{const parsed=new URL(u);if(parsed.protocol!=="https:")throw 0; if(!/bookmyshow\.com$/i.test(parsed.hostname)&&!parsed.hostname.endsWith(".bookmyshow.com"))throw 0;window.open(parsed.href,"_blank","noopener");}catch{el("saveStatus").textContent="Enter a valid HTTPS BookMyShow URL first."; }});
let alertSent=false;
function updateCountdown(){const raw=el("releaseAt").value; if(!raw){el("countdown").textContent="Set a release time above";return;}const target=new Date(raw).getTime();if(!Number.isFinite(target)){el("countdown").textContent="Invalid release time";return;}const diff=target-Date.now();if(diff<=0){el("countdown").textContent="Release time reached — check the official page";if(!alertSent&&Notification.permission==="granted"){new Notification("Booking time reached",{body:"Open BookMyShow and follow the official booking flow."});alertSent=true;}return;}const s=Math.floor(diff/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),sec=s%60;el("countdown").textContent=(d?d+"d ":"")+[h,m,sec].map(v=>String(v).padStart(2,"0")).join(":");}
setInterval(updateCountdown,1000);
el("releaseAt").addEventListener("change",()=>{alertSent=false;save();updateCountdown();});
el("notifyBtn").addEventListener("click",async()=>{if(!("Notification"in window)){el("notifyStatus").textContent="Notifications are not supported in this browser.";return;}const p=await Notification.requestPermission();el("notifyStatus").textContent=p==="granted"?"Alerts enabled while this app is active. Android may pause background alerts.":"Notification permission was not granted.";});
if("serviceWorker"in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
load();