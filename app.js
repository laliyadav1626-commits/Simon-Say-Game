let gameSeq = [];
let userSeq = [];

let btns = ["yellow","red","green","blue"];
 let started = false;
 let level = 0;

 let h2 = document.querySelector("h2");
 document.addEventListener("keypress",function(){
    if(started == false){
        console.log("Game is started");
        started = true;
        
        levelUp();
    }
 })
 function btnFlash(btn){
   btn.classList.add("flash");  //adding class
   setTimeout(function(){
     btn.classList.remove("flash");   //remove class
   },250)
 }

  function userFlash(btn){                      //userFlash function define
   btn.classList.add("userFlash");
   setTimeout(function(){
     btn.classList.remove("userFlash");
   },250)
 }

 function levelUp(){
    userSeq = []; 
    level++;
    h2.innerText = `Level ${level}`
  let randomIdx = Math.floor(Math.random()*4);              //generate random color
  let randomColor = btns[randomIdx];
  let ranBtn = document.querySelector(`.${randomColor}`);
  gameSeq.push(randomColor);
  console.log(gameSeq);
    btnFlash(ranBtn);
 }

 function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
       if(userSeq.length == gameSeq.length){
        setTimeout(levelUp,1000);
       }
    }else{
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br/> Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor = "white";
        },150);
        reset();
    }
 }
 function btnPress(){
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
 }

 let allBtns = document.querySelectorAll(".btn");
 for(btn of allBtns){
    btn.addEventListener("click" , btnPress);
 }
 function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
 }