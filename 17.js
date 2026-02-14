
let intervalloPioggia;
const heartEmojis = ['🩵'];

function vaiAllaSorpresa() {
    document.getElementById('schermata-ricordi').classList.add('hidden');
    document.getElementById('schermata-sorpresa').classList.remove('hidden');
}

function openLetter() {
    const busta = document.getElementById("mailWrapper");
    const lettera = document.getElementById("letter");


    lettera.classList.add("show");
    busta.classList.add("busta-aperta");
    startContinuousHeartRain();
}


function tornaIndietro() {
    document.getElementById('schermata-sorpresa').classList.add('hidden');
    document.getElementById('schermata-ricordi').classList.remove('hidden');

    const busta = document.getElementById("mailWrapper");
    const lettera = document.getElementById("letter");
    
    lettera.classList.remove("show");
    busta.classList.remove("busta-aperta");

    clearInterval(intervalloPioggia);
    
    const container = document.getElementById("heartRain");
    container.innerHTML = ''; 
}

function startContinuousHeartRain() {
    intervalloPioggia = setInterval(() => {
        createHeart();
    }, 200); 
}

function createHeart() {
    const heartContainer = document.getElementById("heartRain");
    const heart = document.createElement("span");
    
    heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";    
    heartContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), 5000);
}