let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;
let h2=document.querySelector("h2");


let btns=["red","yellow","green","purple"];

document.addEventListener("keypress",function(){
    
    if(started == false){
        console.log("game is started");
        started=true;
    }
    levelUp();
}) 

function checkAns(){
   
    let idx=userSeq.length-1; 
    if(userSeq[idx] === gameSeq[idx]){
      if(userSeq.length === gameSeq.length){
        setTimeout(levelUp,1000);
      }
    }else{
        h2.innerText="You lost the game please Restart!";
        reset();
    }
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(()=>{
        btn.classList.remove("userFlash");
    },250);
}

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(()=>{
        btn.classList.remove("flash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    console.log(randColor);
  
    gameSeq.push(randColor);

    gameFlash(randBtn);
}


function btnPress(){
   
    console.log(this);
    let btn=this;
   
    userFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
 

    
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);


}
function reset(){
    gameSeq=[];
    userSeq=[];
    level=0;

}