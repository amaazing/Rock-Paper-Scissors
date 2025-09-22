function getComputerChoice(){
    const randChoice = Math.random();
    let computerChoice = "Blank";
    if (randChoice<=0.33){
        computerChoice =  "Rock";
    } else if (randChoice<=0.66 && randChoice>0.33){
        computerChoice = "Paper";
    } else {
        computerChoice = "Scissors";
    }
    return computerChoice;
}

function getHumanChoice(){
    const rock = document.querySelector("#rock");
    const paper = document.querySelector("#paper");
    const scissors = document.querySelector("#scissors");
    rock.addEventListener("click", () => {
        playGame("Rock");
    })
    paper.addEventListener("click", () => {
        playGame("Paper");
    })
    scissors.addEventListener("click", () => {
        playGame("Scissors");
    })
}

function playRound(humanChoice, computerChoice, humanScore, computerScore){
    const lostMessage = "You lose! " + computerChoice + " beats " + humanChoice + ".";
    const winMessage = "You win! " + humanChoice + " beats " + computerChoice + ".";
    const tieMessage = "You tie!";

    console.log("Player : " + humanChoice);
    console.log("Computer : " + computerChoice);
    if ((humanChoice == "Rock" && computerChoice == "Scissors") || (humanChoice == "Scissors" && computerChoice == "Paper") || (humanChoice == "Paper" && computerChoice == "Rock")){
        console.log(winMessage);
        humanScore += 1;
    } else if ((computerChoice == "Rock" && humanChoice == "Scissors") || (computerChoice == "Scissors" && humanChoice == "Paper") || (computerChoice == "Paper" && humanChoice == "Rock")){
        console.log(lostMessage);
        computerScore += 1;
    } else {
        console.log(tieMessage);
    }
    console.log("Player Score: " + humanScore);
    console.log("Computer Score: " + computerScore);
    return { humanScore, computerScore };
}

function playGame(humanSelection){
    const computerSelection = getComputerChoice();
    const result = playRound(humanSelection, computerSelection, humanScore, computerScore);
    humanScore = result.humanScore;
    computerScore = result.computerScore;
    updateScore(humanScore, computerScore, container);
}

function updateScore(humanScore, computerScore, container){
    container.textContent = "Player Score: " + humanScore + " " + "Computer Score: " + computerScore;
}

let humanScore = 0;
let computerScore = 0;
getHumanChoice();
const container = document.querySelector("#score");
container.textContent = "Player Score: " + humanScore + " " + "Computer Score: " + computerScore;

