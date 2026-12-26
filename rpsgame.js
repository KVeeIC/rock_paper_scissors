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

        return "You chose scissors!"

    } else {
        
        return "HEY! NO CHEATING! THE GAME IS CALLED ROCK PAPER SCISSORS! NOT ROCK PAPER AND.........well whatever you just put."
    }

}


let humanScore = 0
let computerScore = 0



function playRound(humanChoice, computerChoice) {
    if (humanChoice && humanChoice.toLowerCase() === "rock" && computerChoice === "paper") {
      
        computerScore++
        
        console.log("Paper beats rock. You lose this round!")  

    }
   else if (humanChoice && humanChoice.toLowerCase() === "paper" && computerChoice === "rock") {

        humanScore++

        console.log("Paper beats rock. You win this round!")
   } 

   else if (humanChoice && humanChoice.toLowerCase() === "rock" && computerChoice === "rock") {

   
    
    console.log("It was a tie!")

   }  
   else if (humanChoice && humanChoice.toLowerCase() === "paper" && computerChoice === "paper") {

   
    
    console.log("It was a tie!")
   }

   else if (humanChoice && humanChoice.toLowerCase() === "scissors" && computerChoice === "scissors") {

   
    
    console.log("It was a tie!")

   }
}

const humanSelection = getHumanChoice();

const computerSelection = getComputerChoice();

