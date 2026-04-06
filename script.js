function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3)
    return choice
}

function getHumanChoice() {
    let choice = prompt("Enter 'Rock', 'PAPER' or 'SCISSORS'")
    choice = choice.toLowerCase()
    if (choice === 'rock') {
        return 0
    } else if (choice === 'paper') {
        return 1
    } else if (choice === 'scissors') {
        return 2
    } else {
        console.log("Wrong Input")
        return getHumanChoice()
    }
}

function determineRoundWinner(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        return 'tie'
    } else if ((humanChoice == 0 && computerChoice == 2) || (humanChoice == 1 && computerChoice == 0) || (humanChoice == 2 && computerChoice == 1)) {
        return 'human'
    } else {
        return 'computer'
    }
}

function displayChoice(humanChoice, computerChoice) {
    let humanPick
    let computerPick

    if (humanChoice == 0) {
        humanPick = "Rock"
    } else if (humanChoice == 1) {
        humanPick = "Paper"
    } else if (humanChoice == 2) {
        humanPick = "Scissors"
    }

    if (computerChoice == 0) {
        computerPick = "Rock"
    } else if (computerChoice == 1) {
        computerPick = "Paper"
    } else if (computerChoice == 2) {
        computerPick = "Scissors"
    }

    console.log("Human Choice: " + humanPick)
    console.log("Computer Choice: " + computerPick)
}

function playGame() {
    console.log("*****Rock Paper Scissors*****")
    let username = prompt("Enter username")

    let humanScore = 0
    let computerScore = 0

    function playRound() {
        let computerChoice = getComputerChoice()
        let humanChoice = getHumanChoice()

        displayChoice(humanChoice, computerChoice)

        let roundWinner = determineRoundWinner(humanChoice, computerChoice)

        if (roundWinner == 'human') {
            humanScore++
            console.log(username + " won this round")
        } else if (roundWinner == 'computer') {
            computerScore++
            console.log("Compter won this round")
        } else if (roundWinner == 'tie') {
            console.log("Its a tie")
        } else {
            console.log("whyyyyy")
        }
    }


    for (i = 1; i <= 5; i++) {
        console.log("Round " + i + ": Computer vs " + username)
        playRound()
    }

    console.log("Total Scores")
    console.log(username + ": " + humanScore)
    console.log("Computer: " + computerScore)

    if (humanScore > computerScore) {
        console.log("🎉🎉 " + username + " won by winning " + humanScore + "/5 rounds")
    } else if (computerScore > humanScore) {
        console.log("🎉🎉 Computer won by winning " + computerScore + "/5 rounds")
    } else {
        console.log("Its a tieee")
    }

    console.log("Thanks for playing")
    console.log("See ya next time " + username)
}

playGame()