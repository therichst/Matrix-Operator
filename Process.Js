document.getElementById("Restart").addEventListener("click", Matrix) 
const item = document.getElementById("gridstuff")
const cok = document.getElementsByClassNam("gridT")

function Matrix() {
    const M = document.getElementById("M").value;
    const N = document.getElementById("N").value;
    console.log(M,N)
    dupe(M,N)
}

function dupe(p,q) {
    for (let i = 0; i<p*q; i++) {
        const clone = item.content.cloneNode(true);
        clone.querySelector('Input').id= 'input-${i}';
        cok.appendChild(clone);
        console.log("Success");
    }
    if (document.getElementById("Restart").addEventListener("click") = true) {
        
    }
}