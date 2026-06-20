//ROCK,PAPER,SCISSOR

const choices=["Rock","Paper","Scissor"];
const playerDisplay=document.getElementById("playerDisplay");
const computerDisplay=document.getElementById("computerDisplay");
const resultDisplay=document.getElementById("resultDisplay");
const playerScoreDisplay=document.getElementById("playerScoreDisplay");
const computerScoreDisplay=document.getElementById("computerScoreDisplay");
let playerScore,computerScore = 0;

function playGame(playerChoice){
    const computerChoice = choices[Math.floor(Math.random()*3)];
    let result = "";

    if(playerChoice===computerChoice){
        result="TIE TRY AGAIN!"
    }
    else{
        switch(playerChoice){
            case "Rock" :
                result=(computerChoice==="Scissor")?"YOU WON":"YOU LOST!";
                break;
            case "Paper" :
                result=(computerChoice==="Rock")?"YOU WON":"YOU LOST!";
                break;

            case "Scissor":
                result=(computerChoice==="Paper")? "YOU WON":"YOU LOST!"
        }
    }
    playerDisplay.textContent=`PLAYER:${playerChoice}`;
    computerDisplay.textContent=`COMPUTER:${computerChoice}`;
    resultDisplay.textContent=result;
    resultDisplay.classList.remove("greenText","redText");

    switch(result){
        case "YOU WON":
            resultDisplay.classList.add("greenText");
            playerScore++;
            playerScoreDisplay.textContent=playerScore;
            break;

        case "YOU LOST!":
            resultDisplay.classList.add("redText");
            computerScore++;
            computerScoreDisplay.textContent = computerScore;
            break;

    }

}