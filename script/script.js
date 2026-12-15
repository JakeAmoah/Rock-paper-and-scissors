function getComputerChoice() {
    let choice_1 = "rock";
    let choice_2 = "paper";
    let choice_3 = "scissors";

    let computerChoice = Math.floor(Math.random() * 3) + 1;
    if(computerChoice === 1) {
        return choice_1;

    } else if(computerChoice === 2) {
        return choice_2;

    } else {
        return choice_3;
    }
}

function getHumanChoice() {
    let humanChoice = prompt("rock, paper or scissors?");
    return humanChoice.toLowerCase();
}

let playerScore = 0;
let computerScore = 0;

function playRound(getComputer, getHuman) {
if(getComputer === "rock" && getHuman === "scissors") {
    alert(`You lose! ${getComputer} beats ${getHuman}`);
    computerScore += 3;

}else if(getComputer === "scissors" && getHuman === "rock") {
    alert(`You win! ${getHuman} beats ${getComputer}`);
    playerScore += 3;

}else if(getComputer === "paper" && getHuman === "rock") {
    alert(`You lose! ${getComputer} beats ${getHuman}`);
    computerScore += 3;

}else if(getComputer === "rock" && getHuman === "paper") {
    alert(`You win! ${getHuman} beats ${getComputer}`);
    playerScore += 3;

}else if(getComputer === "scissors" && getHuman === "paper") {
    alert(`You lose! ${getComputer} beats ${getHuman}`);
    computerScore += 3;

}else if(getComputer === "paper" && getHuman === "scissors") {
    alert(`You win! ${getHuman} beats ${getComputer}`);
    playerScore += 3;

}else if(getComputer === getHuman) {
    alert(`It's a tie! ${getComputer} and ${getHuman} are the same`);

}else {
    alert(`Wrong Input! either ${getComputer} or ${getHuman}`);
}
}

function playGame() {
    let rounds = 5;
    for(let num = 0; num < rounds; num++ ) {
        const humanSelection = getHumanChoice();
        if(humanSelection === null) {
            break;
        }

        const computerSelection = getComputerChoice();
        playRound(computerSelection, humanSelection);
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