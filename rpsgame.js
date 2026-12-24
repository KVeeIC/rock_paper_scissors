function getComputerChoice() {

const x = Math.floor(Math.random() * 3) + 1;

if (x >= 0) {

    return "Your opponent chose rock!"

    } else if (x >= 1) {

    return "Your opponent chose paper!"

    } else {

    return "Your opponent chose scissors!"
    }

}

