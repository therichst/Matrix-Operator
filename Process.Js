 const item = document.getElementById("gridstuff")
const cok = document.getElementById("gridT")
document.getElementById("Op").nodeName

function dupe() {
    const A = document.getElementById("M").value;
    const B = document.getElementById("N").value;
    cok.replaceChildren();
    cok.style.setProperty('--col',A)
    cok.style.setProperty('--row',B)
    for (let M = 0; M<A; M++) {
        for (let N=0; N<B; N++) {
            const clone = item.content.cloneNode(true);
            clone.querySelector("input").id = M, N
            cok.appendChild(clone);
            console.log(M, N)
        }
    }
}

function operator (Huh){
    switch(Huh) {
        case "Transpose":
            
    }
}

document.getElementById("M").addEventListener('blur', dupe)
document.getElementById("N").addEventListener('blur', dupe)
document.getElementById("Op").addEventListener('change', operator(document.getElementById("Op").value))