const sec = document.getElementById("second");
const item = document.getElementById("gridstuff");
const cok = document.getElementById("gridT");
const coe = document.getElementById("gridagain");
const cuk = document.getElementById("Answer");
const Fine = document.getElementById("finish");
const Yuh = document.getElementById("For");

function dupe(yuh) {
    const A = document.getElementById("M").value;
    const B = document.getElementById("N").value;
    yuh.replaceChildren();
    yuh.style.setProperty('--col',A)
    yuh.style.setProperty('--row',B)

    for (let M = 0; M<A; M++) {
        for (let N=0; N<B; N++) {
            const clone = item.content.cloneNode(true);
            const clonein = clone.querySelector("input")
            if (yuh == cok) {
                    clonein.id = `${M}${N}J`;
            } else if (yuh == coe) {
                clonein.id = `${M}${N}K`;
            }
            yuh.appendChild(clone);
            console.log(clonein.id)
        }
    }
}

function operator (){
    switch(document.getElementById("Op").value) {
        case "+":
            dupe(coe)
            break;
        case "-":
            dupe(coe)
            break;
        case "*" :
            const clone = sec.content.cloneNode(true);
            Yuh.appendChild(clone);
    }
}

function start () {
    const A = document.getElementById("M").value;
    const B = document.getElementById("N").value;
    let P = [];
    let Q = [];
    let PQ = [];

    switch(document.getElementById("Op").value) {
        case "+":
            for (let M = 0; M<A; M++) {
                P.push([]);
                Q.push([]);
                PQ.push([]);
                for (let N=0; N<B; N++) {
                    P[M].push(document.getElementById(`${M}${N}J`).value);
                    Q[M].push(document.getElementById(`${M}${N}K`).value);
                    PQ[M].push(Number(P[M][N])+Number(Q[M][N]));
                }
            }
            break;
        case "-":
            for (let M = 0; M<A; M++) {
                P.push([]);
                Q.push([]);
                PQ.push([]);
                for (let N=0; N<B; N++) {
                    P[M].push(document.getElementById(`${M}${N}J`).value);
                    Q[M].push(document.getElementById(`${M}${N}K`).value);
                    PQ[M].push(Number(P[M][N])-Number(Q[M][N]));
                }
            }
            break;
        case "*" :

    }
    out(PQ);    
}

function out(Answer) {
    const A = Answer.length;
    const B = Answer[0].length;
    cuk.replaceChildren();
    cuk.style.setProperty('--col',A)
    cuk.style.setProperty('--row',B)
    for (let M = 0; M<A; M++) {
        for (let N=0; N<B; N++) {
            const clone = Fine.content.cloneNode(true);
            clone.querySelector("p").textContent = `${Answer[M][N]}`;
            cuk.appendChild(clone);
        }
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
document.getElementById("Start").addEventListener('click', start)