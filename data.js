import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push, set, onValue, remove } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
apiKey:"demo",
authDomain:"demo",
databaseURL:"demo",
projectId:"demo"
};

const app=initializeApp(firebaseConfig);
const db=getDatabase(app);

let currentUser=JSON.parse(localStorage.getItem("BLEU4_USER"));
if(!currentUser) location="index.html";
window.currentUser=currentUser;

window.logout=()=>{localStorage.clear();location="index.html";}

let events=[];
window.events=events;

onValue(ref(db,"events"),snap=>{
events=[];
snap.forEach(c=>{
events.push({...c.val(),id:c.key});
});
if(window.refreshUI) window.refreshUI();
});

window.addEvent=(t,s,e,conc)=>{
push(ref(db,"events"),{title:t,start:s,end:e,concerned:conc,participants:{},indisponibles:{}});
};

window.getEventsByDate=(date)=>{
return events.filter(e=>e.start<=date && e.end>=date);
};

window.deleteEvent=(id)=>{
remove(ref(db,"events/"+id));
};

window.setParticipation=(id,status)=>{
const ev=events.find(e=>e.id===id);
if(!ev) return;
if(!ev[status]) ev[status]={};
ev[status][currentUser.login]=currentUser;
set(ref(db,"events/"+id),ev);
};
