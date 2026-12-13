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

