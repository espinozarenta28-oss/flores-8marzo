
/* flores suaves al inicio */

function floatingFlowers(){

let flowers=["🌸","🌹","🌺","💐","🌷"];

for(let i=0;i<30;i++){

let flower=document.createElement("div");

flower.className="flower";

flower.innerHTML=flowers[Math.floor(Math.random()*flowers.length)];

flower.style.left=Math.random()*100+"vw";

flower.style.fontSize=(Math.random()*30+20)+"px";

flower.style.animationDuration=(Math.random()*8+5)+"s";

document.body.appendChild(flower);

}

}

floatingFlowers();


/* lluvia masiva de flores */

function flowerStorm(){

let flowers=["🌸","🌹","🌺","💐","🌷"];

for(let i=0;i<250;i++){

let flower=document.createElement("div");

flower.className="flower";

flower.innerHTML=flowers[Math.floor(Math.random()*flowers.length)];

flower.style.left=Math.random()*100+"vw";

flower.style.fontSize=(Math.random()*35+20)+"px";

flower.style.animationDuration=(Math.random()*4+3)+"s";

document.body.appendChild(flower);

}

}