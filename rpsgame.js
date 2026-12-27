function getComputerChoice() {

    

const x = Math.floor(Math.random() * 3) 

if (x === 0) {

    console.log("Your opponent chose rock!")
    computerChoice = "rock";

    } else if (x === 1) {

    console.log("Your opponent chose paper!")
    computerChoice = "paper";

    } else {

    console.log("Your opponent chose scissors!")
    computerChoice = "scissors"
    
    }

   return computerChoice;

} 

let humanChoice;
let computerChoice;

function getHumanChoice() {
    const answer = prompt("Make your move!", "I choose.....")
if (answer && answer.toLowerCase() === "rock")   {

    console.log("You chose rock!")
    humanChoice = "rock";

    } else if (answer && answer.toLowerCase() === "paper") {

        console.log("You chose paper!")
        humanChoice = "paper"

    } else if (answer && answer.toLowerCase() === "scissors") {

        console.log("You chose scissors!")
        humanChoice = "scissors"

    } else {
        
        console.log("HEY! NO CHEATING! THE GAME IS CALLED ROCK PAPER SCISSORS! NOT ROCK PAPER AND.........well whatever you just put.")
    }
    return humanChoice;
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

   else if (humanChoice && humanChoice.toLowerCase() === "scissors" && computerChoice === "paper") {

        humanScore++

        console.log("Scissors cuts paper. You win this round!")
          
   }

   else if (humanChoice && humanChoice.toLowerCase() === "paper" && computerChoice === "scissors") {

        computerScore++

        console.log("Scissors cuts paper. You lose this round!")

   }

   else if (humanChoice && humanChoice.toLowerCase() === "scissors" && computerChoice === "rock") {

        computerScore++

        console.log("Rock beats scissors. You lose this round!")
   }

   else if (humanChoice && humanChoice.toLowerCase() === "rock" && computerChoice === "scissors") {

        humanScore++

        console.log("Rock beats scissors. You win this round!")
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
 
playRound(humanSelection, computerSelection);