const sec = document.getElementById("second")
const item = document.getElementById("gridstuff")
const cok = document.getElementById("gridT")
const coe = document.getElementById("gridagain")
const scok = document.getElementById("For")

function dupe(yuh) {
    const A = document.getElementById("M").value;
    const B = document.getElementById("N").value;
    yuh.replaceChildren();
    yuh.style.setProperty('--col',A)
    yuh.style.setProperty('--row',B)
    for (let M = 0; M<A; M++) {
        for (let N=0; N<B; N++) {
            const clone = item.content.cloneNode(true);
            clone.querySelector("input").id = `${M}${N}`;
            yuh.appendChild(clone);
        }
    }
}

function operator (){
    switch(document.getElementById("Op").value) {
        case "+":
            dupe(coe)
        case "-":

    }
}

document.getElementById("M").addEventListener("blur", () => {
    dupe(cok);
    operator();
});
document.getElementById("N").addEventListener("blur", () => {
    dupe(cok);
    operator();
});
document.getElementById("Op").addEventListener('change', operator)