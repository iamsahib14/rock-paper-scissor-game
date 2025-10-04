let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score")

const genComChoice = () => {
    const options =["rock" , "paper" , "scissors"];
    const ranIdx = Math.floor(Math.random()*3)
    return options[ranIdx];
};

const gameDraw = () => {
    console.log("Game is Draw");
    msg.innerText = "Game was Draw . Play Again";
    msg.style.backgroundColor = "#081b31"
};

const showWinner = (userWin , userChoice , compChoice) => {
    if(userWin){
        console.log("You Win!")
        userScore++;
        userScorePara.innerText= userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText= compScore;
        console.log("You Loss!")
        msg.innerText = `You lost . ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
    };
};

const playGame = (userChoice) =>{
console.log("user choice = " ,  userChoice);
const compChoice = genComChoice();
console.log("comp choice" , compChoice);
if( userChoice === compChoice ){
    gameDraw();
} else{
    let userWin = true;
    if(userChoice==="rock"){
        userWin = compChoice === "paper" ? false : true;
    }
    else if(userChoice === "paper") {
        userWin = compChoice === "scissors" ? false : true;
    } else {
        userWin = compChoice === "rock" ? false : true;
    };
    showWinner(userWin , userChoice , compChoice);
}
}
 
 
choices.forEach((choice) =>{
choice.addEventListener("click", () => 
{const userChoice = choice.getAttribute("id") 
    console.log("choice was clicked" , userChoice);
    playGame(userChoice);

});
});  