function getComputerChoice() {
    let choice_1 = "Rock";
    let choice_2 = "Paper";
    let choice_3 = "scissors";

    const computerChoice = Math.floor(Math.random() * 3) + 1;
    if(computerChoice === 1) {
        return choice_1;

    } else if(computerChoice === 2) {
        return choice_2;

    } else {
        return choice_3;
    }
}

function getHumanChoice() {
    const humanChoice = prompt("rock, paper or scissors?");
    return humanChoice.toLowerCase();
}

const playerScore = 0;
const computerScore = 0;

function playRound(getComputer, getHuman) {
if(getComputer.toLowerCase() === "rock" && getHuman === "scissors") {
    console.log("You lose! Rock beats scisssors");
}else if(getComputer.toLowerCase() === "scissors" && getHuman === "rock") {
    console.log("You win!");
}else if(getComputer.toLowerCase() === "paper" && getHuman === "rock") {
    console.log("You lose! Paper beats rock");
}else if(getComputer.toLowerCase() === "rock" && getHuman === "paper") {
    console.log("You win!");
}else if(getComputer.toLowerCase() === "scissors" && getHuman === "paper") {
    console.log("You lose! scissors beats paper");
}else if(getComputer.toLowerCase() === "paper" && getHuman === "scissors") {
    console.log("You win!")
}else {
    console.log("It's a tie");
}
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(computerSelection, humanSelection);