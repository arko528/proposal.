const text="Hi My Princess 👑 ❤️";

let i=0;

function type(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(type,100);

}

}

type();

const start=new Date("2000-01-01");

function counter(){

const now=new Date();

const diff=now-start;

const days=Math.floor(diff/(1000*60*60*24));

document.getElementById("days").innerHTML=days+" Days";

}

counter();

setInterval(counter,1000);

const no=document.getElementById("no");

no.addEventListener("mouseover",()=>{

no.style.position="absolute";

no.style.left=Math.random()*80+"%";

no.style.top=Math.random()*80+"%";

});

document.getElementById("yes").onclick=()=>{

confetti({

particleCount:250,

spread:150,

origin:{y:0.6}

});

alert("Yayyyyy ❤️❤️ I Love You Forever 🥰");

};