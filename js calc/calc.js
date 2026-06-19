function enin(userin){
    let screen = document.getElementById("calc");
    screen.value = screen.value + userin;
}

function clearb(){
    document.getElementById("calc").value = "";
}

function solve(){
    let screen = document.getElementById("calc");
    screen.value = eval(screen.value);
}