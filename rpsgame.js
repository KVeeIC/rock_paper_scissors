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
    const rps = prompt("Make your move!", "I choose.....") 

}

console.log(getComputerChoice())
console.log(getHumanChoice())