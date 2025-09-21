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
    let humanChoice = prompt("Please enter your choice: ");
    return humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1).toLowerCase();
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

function playGame(){
    for (let round = 1; round <= 5; round++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        console.log("Round " + round);
        const result = playRound(humanSelection, computerSelection, humanScore, computerScore);
        humanScore = result.humanScore;
        computerScore = result.computerScore;
    }
}

let humanScore = 0;
let computerScore = 0;
playGame();
