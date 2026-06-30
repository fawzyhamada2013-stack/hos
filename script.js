const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 1600;
canvas.height = 900;

const startGame = document.getElementById("startGame");
const loadingScreen = document.getElementById("loadingScreen");

const moneyText = document.getElementById("money");
const dayText = document.getElementById("day");
const timeText = document.getElementById("time");
const patientCountText = document.getElementById("patientCount");

const patientWindow = document.getElementById("patientWindow");

const patientName = document.getElementById("patientName");
const patientAge = document.getElementById("patientAge");
const patientTemp = document.getElementById("patientTemp");
const patientPulse = document.getElementById("patientPulse");
const patientPressure = document.getElementById("patientPressure");
const diagnosis = document.getElementById("diagnosis");

const doctor = {
    x: 800,
    y: 450,
    speed: 4
};

const keys = {};

let money = 5000;
let day = 1;
let hour = 8;
let minute = 0;

const patients = [];

const names = [
"محمد","أحمد","عمر","يوسف","محمود",
"سارة","ريم","ملك","نور","ليلى"
];

const diseases = [
"نزلة برد",
"كسر",
"التهاب",
"حمى",
"أنفلونزا",
"صداع",
"حساسية"
];

document.addEventListener("keydown",e=>{
keys[e.key.toLowerCase()]=true;
});

document.addEventListener("keyup",e=>{
keys[e.key.toLowerCase()]=false;
});

startGame.onclick=()=>{
loadingScreen.style.display="none";
};

setInterval(()=>{

minute++;

if(minute>=60){
minute=0;
hour++;
}

if(hour>=24){
hour=0;
day++;
}

timeText.textContent=
String(hour).padStart(2,"0")+":"+
String(minute).padStart(2,"0");

dayText.textContent=day;

},1000);

function createPatient(){

patients.push({

x:Math.random()*1450+50,

y:Math.random()*750+80,

name:names[Math.floor(Math.random()*names.length)],

age:Math.floor(Math.random()*60)+10,

temp:(36+Math.random()*4).toFixed(1),

pulse:Math.floor(Math.random()*40)+60,

pressure:
(Math.floor(Math.random()*50)+90)+"/"+
(Math.floor(Math.random()*20)+60),

disease:diseases[Math.floor(Math.random()*diseases.length)],

treated:false

});

patientCountText.textContent=patients.length;

}

for(let i=0;i<8;i++) createPatient();

canvas.onclick=e=>{

const rect=canvas.getBoundingClientRect();

const mx=(e.clientX-rect.left)*(1600/canvas.clientWidth);

const my=(e.clientY-rect.top)*(900/canvas.clientHeight);

patients.forEach(p=>{

if(
Math.abs(mx-p.x)<20 &&
Math.abs(my-p.y)<35
){

patientName.textContent=p.name;
patientAge.textContent=p.age;
patientTemp.textContent=p.temp+" °C";
patientPulse.textContent=p.pulse;
patientPressure.textContent=p.pressure;
diagnosis.textContent=p.disease;

patientWindow.style.display="block";

}

});

};

document.getElementById("closePatient").onclick=()=>{
patientWindow.style.display="none";
};

document.getElementById("toolMedicine").onclick=()=>{

money+=200;

moneyText.textContent=money;

};

document.getElementById("toolInjection").onclick=()=>{

money+=300;

moneyText.textContent=money;

};

document.getElementById("toolBandage").onclick=()=>{

money+=150;

moneyText.textContent=money;

};

function update(){

if(keys["w"]||keys["arrowup"])
doctor.y-=doctor.speed;

if(keys["s"]||keys["arrowdown"])
doctor.y+=doctor.speed;

if(keys["a"]||keys["arrowleft"])
doctor.x-=doctor.speed;

if(keys["d"]||keys["arrowright"])
doctor.x+=doctor.speed;

doctor.x=Math.max(20,Math.min(1580,doctor.x));
doctor.y=Math.max(20,Math.min(880,doctor.y));

}

function drawHuman(x,y,color){

ctx.fillStyle=color;

ctx.beginPath();
ctx.arc(x,y-18,10,0,Math.PI*2);
ctx.fill();

ctx.fillRect(x-6,y-8,12,24);

ctx.fillRect(x-14,y-5,8,18);
ctx.fillRect(x+6,y-5,8,18);

ctx.fillRect(x-5,y+16,4,18);
ctx.fillRect(x+1,y+16,4,18);

}

function drawHospital(){

ctx.fillStyle="#e8f5e9";
ctx.fillRect(0,0,1600,900);

ctx.strokeStyle="#bdbdbd";
ctx.lineWidth=3;

for(let x=0;x<1600;x+=200){

ctx.beginPath();
ctx.moveTo(x,0);
ctx.lineTo(x,900);
ctx.stroke();

}

for(let y=0;y<900;y+=180){

ctx.beginPath();
ctx.moveTo(0,y);
ctx.lineTo(1600,y);
ctx.stroke();

}

ctx.fillStyle="#1565c0";
ctx.fillRect(620,20,360,70);

ctx.fillStyle="white";
ctx.font="30px Arial";
ctx.fillText("🏥 HOSPITAL",690,65);

}

function draw(){

drawHospital();

drawHuman(doctor.x,doctor.y,"#1976d2");

patients.forEach(p=>{

drawHuman(
p.x,
p.y,
p.treated?"green":"crimson"
);

});

}

function loop(){

update();

draw();

requestAnimationFrame(loop);

}

loop();