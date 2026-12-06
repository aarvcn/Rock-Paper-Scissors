function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * choices.length)];
}

let humanScore = 0;
let computerScore = 0;

const results = document.querySelector("#results");
const buttons = document.querySelectorAll("button");

function playRound(playerSelection, computerSelection) {
    let roundMessage;

    if (playerSelection === computerSelection) {
        roundMessage = `It's a tie! You both chose ${playerSelection}.`;
    } else if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper")
    ) {
        humanScore++;
        roundMessage = `You win this round! ${playerSelection} beats ${computerSelection}.`;
    } else {
        computerScore++;
        roundMessage = `You lose this round! ${computerSelection} beats ${playerSelection}.`;
    }

    results.innerHTML = `<p>${roundMessage}</p>
        <p>Score: You ${humanScore} - ${computerScore} Computer</p>`;

    if (humanScore === 5 || computerScore === 5) {
        const winnerMessage = humanScore === 5
            ? "You won the game!"
            : "The computer won the game!";
        results.insertAdjacentHTML("beforeend", `<p>${winnerMessage}</p>`);
        buttons.forEach((button) => {
            button.disabled = true;
        });
    }
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.id, getComputerChoice());
    });
});
