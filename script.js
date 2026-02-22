const calendar=document.getElementById("calendar");
const monthTitle=document.getElementById("monthTitle");
const dayDetails=document.getElementById("dayDetails");
const selectedDate=document.getElementById("selectedDate");
const totalStudy=document.getElementById("totalStudy");
const studyChecklist=document.getElementById("studyChecklist");
const monthlyProgress=document.getElementById("monthlyProgress");
const monthlyText=document.getElementById("monthlyText");
const notification=document.getElementById("notification");

let currentYear=2026;
let currentMonth=new Date().getMonth();
let selectedDay=null;

/* CALENDÁRIO REAL 2026 */
function generateCalendar(){
calendar.innerHTML="";
const daysInMonth=new Date(currentYear,currentMonth+1,0).getDate();

monthTitle.innerText=
new Date(currentYear,currentMonth)
.toLocaleString("pt-br",{month:"long",year:"numeric"});

for(let i=1;i<=daysInMonth;i++){
const day=document.createElement("div");
day.classList.add("day");
day.innerText=i;

if(localStorage.getItem(`${currentYear}-${currentMonth}-${i}-done`)){
day.classList.add("completed");
}

day.onclick=()=>openDay(i);
calendar.appendChild(day);
}

updateMonthlyProgress();
}

function openDay(day){
selectedDay=day;
studyChecklist.innerHTML="";
const date=new Date(currentYear,currentMonth,day);
const weekDay=date.getDay();

selectedDate.innerText=`Dia ${day}`;

let blocks=[];
let total=0;

if(weekDay===6){
total=4;
blocks=[
["50min Conteúdo Novo",false],
["10min Pausa",true],
["50min Conteúdo Novo",false],
["10min Pausa",true],
["50min Exercícios",false],
["10min Pausa",true],
["50min Revisão",false]
];
}
else if(weekDay===0){
total=1;
blocks=[["1h Revisão Leve",false]];
}
else{
total=2;
blocks=[
["40min Vídeo Aula",false],
["10min Pausa",true],
["40min Leitura PDF",false],
["10min Pausa",true],
["20min Resumo Ativo",false]
];
}

totalStudy.innerText=total+" horas";

blocks.forEach((block,index)=>{
const div=document.createElement("div");
div.classList.add("check-item");
if(block[1]) div.classList.add("pausa");

const checkbox=document.createElement("input");
checkbox.type="checkbox";

checkbox.onchange=()=>checkCompletion();

div.append(block[0]);
div.appendChild(checkbox);
studyChecklist.appendChild(div);
});

dayDetails.classList.remove("hidden");
}

function checkCompletion(){
const checkboxes=document.querySelectorAll("#studyChecklist input");
const allDone=[...checkboxes].every(cb=>cb.checked);

if(allDone){
localStorage.setItem(`${currentYear}-${currentMonth}-${selectedDay}-done`,true);
showNotification("Dia concluído com sucesso 🚀");
generateCalendar();
}
}

function markDayDone(){
localStorage.setItem(`${currentYear}-${currentMonth}-${selectedDay}-done`,true);
showNotification("Dia marcado manualmente.");
generateCalendar();
}

function unmarkDayDone(){
localStorage.removeItem(`${currentYear}-${currentMonth}-${selectedDay}-done`);
showNotification("Conclusão removida.");
generateCalendar();
}

function updateMonthlyProgress(){
const daysInMonth=new Date(currentYear,currentMonth+1,0).getDate();
let completed=0;

for(let i=1;i<=daysInMonth;i++){
if(localStorage.getItem(`${currentYear}-${currentMonth}-${i}-done`)){
completed++;
}
}

monthlyProgress.style.width=(completed/daysInMonth)*100+"%";
monthlyText.innerText=`${completed} de ${daysInMonth} dias concluídos`;
}

function closeDay(){
dayDetails.classList.add("hidden");
}

function changeMonth(v){
currentMonth+=v;
if(currentMonth<0){currentMonth=11;}
if(currentMonth>11){currentMonth=0;}
generateCalendar();
}

/* CRONÔMETRO */
let timer;
let seconds=0;

function startTimer(){
clearInterval(timer);
timer=setInterval(()=>{
seconds++;
updateTimer();
},1000);
}

function pauseTimer(){clearInterval(timer);}
function resetTimer(){clearInterval(timer);seconds=0;updateTimer();}

function updateTimer(){
let h=Math.floor(seconds/3600);
let m=Math.floor((seconds%3600)/60);
let s=seconds%60;
document.getElementById("timeDisplay").innerText=
`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

function showNotification(text){
notification.innerText=text;
notification.classList.remove("hidden");
setTimeout(()=>notification.classList.add("hidden"),3000);
}

generateCalendar();