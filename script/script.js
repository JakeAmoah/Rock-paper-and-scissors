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

let playerScore = 0;
let computerScore = 0;

function playRound(getComputer, getHuman) {
if(getComputer.toLowerCase() === "rock" && getHuman === "scissors") {
    console.log("You lose! Rock beats scisssors");
    computerScore += 3;
}else if(getComputer.toLowerCase() === "scissors" && getHuman === "rock") {
    console.log("You win!");
    playerScore += 3;
}else if(getComputer.toLowerCase() === "paper" && getHuman === "rock") {
    console.log("You lose! Paper beats rock");
    computerScore += 3;
}else if(getComputer.toLowerCase() === "rock" && getHuman === "paper") {
    console.log("You win!");
    playerScore += 3;
}else if(getComputer.toLowerCase() === "scissors" && getHuman === "paper") {
    console.log("You lose! scissors beats paper");
    computerScore += 3;
}else if(getComputer.toLowerCase() === "paper" && getHuman === "scissors") {
    console.log("You win!")
    playerScore += 3;
}else {
    console.log("It's a tie");
}
}

function playGame() {
    let rounds = 5;
    for(let num = 0; num < rounds; num++ ) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

      console.log("Game over");
      if(computerScore > playerScore) {
        console.log("You lost overall!");
        console.log(`You got ${playerScore} points whiles computer got ${computerScore} points`);      
    } else if(computerScore < playerScore) {
        console.log("You won overall!");
        console.log(`You got ${playerScore} points whiles computer got ${computerScore} points`);
    } else {
        console.log(`It was a tie overall`);
    }
 }

playGame();