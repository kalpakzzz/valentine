const name="Annesha";
const proposalText=name+", will you be my Valentine?";
const proposal=document.getElementById("proposal");

let i=0;

function typeWriter(){
  if(i<proposalText.length){
    proposal.innerHTML+=proposalText.charAt(i);
    i++;
    setTimeout(typeWriter,50);
  }
}
typeWriter();

const yes=document.getElementById("yes");
const no=document.getElementById("no");
const message=document.getElementById("message");

/* RUNNING NO */
no.addEventListener("mouseenter",()=>{
  const parent=document.querySelector(".buttons");

  const maxX=parent.offsetWidth-no.offsetWidth;
  const maxY=parent.offsetHeight-no.offsetHeight;

  no.style.left=Math.random()*maxX+"px";
  no.style.top=Math.random()*maxY+"px";
});

/* YES CLICK */
yes.addEventListener("click",()=>{
  message.innerText="I love you the most and I will choose you every single moment.";
  message.style.opacity=1;

  document.getElementById("memorySection").classList.add("show");

  petals();
  confetti();
});

/* PETALS */
function petals(){
  setInterval(()=>{
    const petal=document.createElement("div");
    petal.classList.add("petal");
    petal.innerText="🌹";
    petal.style.left=Math.random()*100+"vw";
    petal.style.animationDuration=4+Math.random()*3+"s";
    document.body.appendChild(petal);
    setTimeout(()=>petal.remove(),7000);
  },300);
}

/* CONFETTI */
function confetti(){
  for(let i=0;i<150;i++){
    const conf=document.createElement("div");
    conf.style.position="fixed";
    conf.style.width="6px";
    conf.style.height="6px";
    conf.style.backgroundColor=["#ff4d6d","#ff8fab","#ffc2d1"][Math.floor(Math.random()*3)];
    conf.style.left=Math.random()*100+"vw";
    conf.style.top="-10px";
    conf.style.animation="fall 3s linear forwards";
    document.body.appendChild(conf);
    setTimeout(()=>conf.remove(),3000);
  }
}
