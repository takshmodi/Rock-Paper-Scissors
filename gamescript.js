let rock = document.getElementById("rock");
let paper = document.getElementById("paper");
let scissors = document.getElementById("scissors");
let result1 = "IT IS A TIE o-o" ;
let result2 = "YOU WON ^-^ ";
let result3 = "YOU LOST v_v";
let choice1 = "ROCK";
let choice2 = "PAPER";
let choice3 = "SCISSORS";
let writtenResult = document.querySelector("#result");
let YourChoice = document.getElementById("ychoice");
let ComputerChoice = document.getElementById("cchoice");
let gif1 = document.getElementById("gif1");
let gif2 = document.getElementById("gif2");
let gif3 = document.getElementById("gif3");
let gif4 = document.getElementById("gif4");
let gif5 = document.getElementById("gif5");
let gif6 = document.getElementById("gif6");

let chosen1, chosen2, a;
a = Math.random();





rock.addEventListener("click",() => {
    chosen1 = rock;
    console.log(chosen1);
    setTimeout(() =>{
        YourChoice.textContent = choice1;
    }, 1000)
     setTimeout(() =>{
       comp();
    }, 1500)
    setTimeout(() =>{
        checkresult();
    }, 2000)
},{once:true})
paper.addEventListener("click",() => {
    chosen1 = paper;
     console.log(chosen1);
    setTimeout(() =>{
        YourChoice.textContent = choice2;
    }, 1000)
    setTimeout(() =>{
       comp();
    }, 1500)
    setTimeout(() =>{
        checkresult();
    }, 2000)
},{once:true})
scissors.addEventListener("click",() => {
    chosen1 = scissors;
     console.log(chosen1);
    setTimeout(() =>{
        YourChoice.textContent = choice3;
    }, 1000)
    setTimeout(() =>{
       comp();
    }, 1500)
    setTimeout(() =>{
        checkresult();
    }, 2000)
},{once:true})

const comp = (() => {if(a<1/3){
    chosen2 = rock;
    ComputerChoice.textContent = choice1;
}else if(a<2/3){
    chosen2 = paper;
   ComputerChoice.textContent = choice2;
}else{
    chosen2 = scissors;
    ComputerChoice.textContent = choice3;
}})
console.log(chosen2);

const checkresult = (() =>{
    if(chosen1 === chosen2){
        if(chosen1 == rock){
            gif4.style.visibility = "visible";
        }else if(chosen1 == paper){
            gif5.style.visibility = "visible";
        }else{
            gif6.style.visibility = "visible";
        }
        console.log(result1);
        writtenResult.textContent = result1
        
    }
    else if(chosen1 == rock){
        if(chosen2 == scissors){
            writtenResult.textContent = result2
            gif2.style.visibility = "visible";
            console.log(result2);
        }else {
            writtenResult.textContent = result3;
            gif1.style.visibility = "visible";
             console.log(result3);
        }
        
    }
    else if(chosen1 == paper){
       if(chosen2 == rock){
            writtenResult.textContent = result2
            gif1.style.visibility = "visible";
            console.log(result2);
       }else {
            writtenResult.textContent = result3
            gif3.style.visibility = "visible";
            console.log(result3);
       }
    }
    else if(chosen1 == scissors){
        if(chosen2 == paper){
            writtenResult.textContent = result2
            gif3.style.visibility = "visible";
            console.log(result2);
        }else{
            writtenResult.textContent = result3;
            gif2.style.visibility = "visible";
            console.log(result3);
        }
    }
})

let retrybtn = document.getElementById("retry");
retrybtn.addEventListener("click", () => {
    location.reload();
})


