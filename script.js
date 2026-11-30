const cells = document.getElementsByClassName("cell")
let player = "O"
let moves = 0

function playerClick(idx){

    if(cells[idx].innerHTML !== "") return

    cells[idx].innerHTML = player
    moves++

    checkWinner()

    if(player=="O") player = "X"
    else player = "O"

    if(moves === 9){
        alert("Game Draw")
        restart()
        return
    }

    document.getElementById("result").innerHTML = player + "'s turn"
}

function restart(){
    window.location = "index.html"
}

function checkWinner(){
    if(player==cells[0].innerHTML && player == cells[1].innerHTML && player == cells[2].innerHTML){
        alert(player + " won the game")
        restart()
        return true
    }
    else if(player==cells[3].innerHTML && player == cells[4].innerHTML && player == cells[5].innerHTML){
        alert(player + " won the game")
        restart()
        return true
    }
    else if(player==cells[6].innerHTML && player == cells[7].innerHTML && player == cells[8].innerHTML){
        alert(player + " won the game")
        restart()
        return true
    }
    else if(player==cells[0].innerHTML && player == cells[3].innerHTML && player == cells[6].innerHTML){
        alert(player + " won the game")
        restart()
        return true
    }
    else if(player==cells[1].innerHTML && player == cells[4].innerHTML && player == cells[7].innerHTML){
        alert(player + " won the game")
        restart()
        return true
    }
    else if(player==cells[2].innerHTML && player == cells[5].innerHTML && player == cells[8].innerHTML){
        alert(player + " won the game")
        restart()
        return true
    }
    else if(player==cells[0].innerHTML && player == cells[4].innerHTML && player == cells[8].innerHTML){
        alert(player + " won the game")
        restart()
        return true
    }
    else if(player==cells[2].innerHTML && player == cells[4].innerHTML && player == cells[6].innerHTML){
        alert(player + " won the game")
        restart()
        return true
    }
    return false
}
