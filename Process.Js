document.getElementById("Restart").addEventListener("click", Matrix) 
const item = document.getElementById("gridstuff")

function Matrix() {
    const M = document.getElementById("M").value;
    const N = document.getElementById("N").value;
    console.log(M,N)
    
}

function dupe() {
    const clone = item.cloneNode(true)
    clone
}