function getComputerChoice() {

const x = Math.floor(Math.random() * 3) 

if (x === 0) {

    return "Your opponent chose rock!"

    } else if (x === 1) {

    return "Your opponent chose paper!"

    } else {

    return "Your opponent chose scissors!"
    }

}

function getHumanChoice() {
    const answer = prompt("Make your move!", "I choose.....")
if (answer && answer.toLowerCase() === "rock")   {

    return "You chose rock!"

    } else if (answer && answer.toLowerCase() === "paper") {

        return "You chose paper!"

    } else if (answer && answer.toLowerCase() === "scissors") {

        return "Youc chose scissors!"

    }

}

console.log(answer)