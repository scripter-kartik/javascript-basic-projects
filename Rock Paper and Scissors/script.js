let playerNumber = document.getElementById('player-n');
let computerNumber = document.getElementById('computer-n');
let resultShow = document.getElementById('result');
let moveLeft = document.getElementById('move-left');

let totalMoves = 10;
let playerScore = 0;
let computerScore = 0;
let moves = ['Rock', 'Paper', 'Scissors'];

function game() {
    if (totalMoves <= 0) {
        if (playerScore > computerScore) {
            resultShow.textContent = 'You won the game!';
        } else if (playerScore < computerScore) {
            resultShow.textContent = 'You lost the game!';
        } else {
            resultShow.textContent = 'The game is a tie!';
        }
        totalMoves = 10;
        playerScore = 0;
        computerScore = 0;
        playerNumber.textContent = playerScore;
        computerNumber.textContent = computerScore;
        moveLeft.textContent = `Moves Left: ${totalMoves}`;
    }
}

function playGame(playerMove) {
    let randomMove = Math.floor(Math.random() * moves.length);
    let computerMove = moves[randomMove];

    console.log(`Player: ${playerMove}, Computer: ${computerMove}`);

    if (playerMove === computerMove) {
        resultShow.textContent = "You both choose same, try again";
    } else if (
        (playerMove === 'Rock' && computerMove === 'Scissors') ||
        (playerMove === 'Paper' && computerMove === 'Rock') ||
        (playerMove === 'Scissors' && computerMove === 'Paper')
    ) {
        resultShow.textContent = "Point goes to you";
        playerScore++;
        playerNumber.textContent = playerScore;
    } else {
        resultShow.textContent = "Point goes to computer";
        computerScore++;
        computerNumber.textContent = computerScore;
    }

    totalMoves--;
    moveLeft.textContent = `Moves Left: ${totalMoves}`;
    game();
}