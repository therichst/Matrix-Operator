const sec = document.getElementById("second");
const item = document.getElementById("gridstuff");
const cok = document.getElementById("gridT");
const coe = document.getElementById("gridagain");
const cuk = document.getElementById("Answer");
const Fine = document.getElementById("finish");
const Yuh = document.getElementById("For");
const Em = document.getElementById("M");
const En = document.getElementById("N");

document.getElementById("Text").style.visibility = "Hidden";

function dupe(yuh, A, B) {
    const keep = {};
    yuh.querySelectorAll('input').forEach(i => { if (i.id) keep[i.id] = i.value; });

    yuh.replaceChildren();
    yuh.style.setProperty('--row', A);
    yuh.style.setProperty('--col', B);

    for (let M = 0; M < A; M++) {
        for (let N = 0; N < B; N++) {
            const clone = item.content.cloneNode(true);
            const clonein = clone.querySelector('input');
            if (yuh == cok) {
                clonein.id = `${M}${N}J`
            } else if (yuh == coe) {
                clonein.id = `${M}${N}K`
            };
            clonein.value = keep[clonein.id] ?? '';
            yuh.appendChild(clone);
        }
    }
}

function operator (){
    if (document.getElementById("Op").value == '*' && (Yuh.querySelector('#Y') || Yuh.querySelector('#Z'))) {
        dupe(coe, document.getElementById("Y").value, document.getElementById("Z").value)
        return;
    } else if (document.getElementById("Op").value != '*' && (Yuh.querySelector('#Y') || Yuh.querySelector('#Z'))){
        Yuh.removeChild(Yuh.querySelector('#Y'))
        Yuh.removeChild(Yuh.querySelector('#Z'))
    }
    switch(document.getElementById("Op").value) {
        case "+":
            dupe(coe, Em.value, En.value)
            break;
        case "-":
            dupe(coe, Em.value, En.value)
            break;
        case "*" :
            const clone = sec.content.cloneNode(true);
            Yuh.appendChild(clone);
            document.getElementById("Y").value = En.value
            break;
        case "Scalar" :
            dupe(coe, 1, 1);
            break;
        case "Transpose" :
            dupe(coe, 0, 0);
            break;
        case "Determinant" :
            dupe(coe,0,0);
            break;
    }
}

function start () {
    if (!Number.isInteger(Number(Em.value)) || Number(Em.value) < 1 || !Number.isInteger(Number(En.value)) || Number(En.value) < 1) return;

    const A = Em.value;
    const B = En.value;
    let C;
    if (Yuh.contains(document.getElementById("Z"))) {C = document.getElementById("Z").value};
    let P = [];
    let Q = [];
    let PQ = [];
    let tem = [];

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
            for (let M = 0; M<A; M++) {
                PQ.push([]);
                for (let N=0; N<C; N++) {
                    PQ[M].push(0);
                    for (let O=0; O<B; O++) {
                        P.push(document.getElementById(`${M}${O}J`).value);
                        Q.push(document.getElementById(`${O}${N}K`).value);
                        tem.push(Number(P[O])*Number(Q[O]));
                        PQ[M][N] += Number(tem[O]); 
                    }
                    P.length = 0;
                    Q.length = 0;
                    tem.length = 0;
                }
            }
            break;
        case "Scalar" :
            for (let M = 0; M<A; M++) {
                PQ.push([]);
                for (let N=0; N<B; N++) {
                    PQ[M].push(Number(document.getElementById(`${M}${N}J`).value)*Number(document.getElementById("00K").value));
            }
        }
        break;
        case "Transpose" :
            for (let M=0; M<B; M++) {
                PQ.push([]);
                for (let N=0; N<A; N++) {
                    PQ[M].push(document.getElementById(`${N}${M}J`).value)
                }
            }
            break;
        case "Determinant" :
            for (let M = 0; M<A; M++) {
                P.push([]);
                for (let N=0; N<B; N++) {
                    P[M].push(Number(document.getElementById(`${M}${N}J`).value));
                }
            }
            if (A == 1) {
                PQ.push(String(P[0][0]))
                return out(PQ);
            }
            for (let M=0; M<A; M++) {
                if (P[M][M] == 0) {
                    for (let N=M+1; N<A; N++) {
                        if (P[N][M] != 0) {
                            Q = P[M]
                            P[M] = P[N]
                            P[N] = Q
                            tem.push(-1);
                            break;
                        } else if (N==A-1) {
                            PQ.push("0");
                            return out(PQ);
                        }
                    }
                }
                for (let N=M+1; N<A; N++) {
                    Q=P[N][M]/P[M][M]
                    for (let j=0; j<A; j++) {
                        P[N][j]=P[N][j]-Q*P[M][j]
                    }
                }
                tem.push(Number(P[M][M]))
            }
            PQ = tem.reduce((a, i) => a * i);
            return out(PQ);
    }
    out(PQ);    
}

function out(Answer) {
    document.getElementById("Text").innerHTML = "=";
    document.getElementById("Text").style.visibility = "Visible";
    if (document.getElementById("Op").value == "Determinant" && Answer != null) {
        cuk.replaceChildren();
        cuk.style.setProperty('--row',1)
        cuk.style.setProperty('--col',1)
        const clone = Fine.content.cloneNode(true);
        clone.querySelector("p").textContent = Answer;
        cuk.appendChild(clone);
        return;
    } else if (!Answer?.length || !Answer[0]?.length) {
        cuk.replaceChildren();
        document.getElementById("Text").style.visibility = "Hidden";
        return;
    }
    const A = Answer.length;
    const B = Answer[0].length;
    cuk.replaceChildren();
    cuk.style.setProperty('--row',A)
    cuk.style.setProperty('--col',B)
    for (let M = 0; M<A; M++) {
        for (let N=0; N<B; N++) {
            const clone = Fine.content.cloneNode(true);
            clone.querySelector("p").textContent = `${Answer[M][N]}`;
            cuk.appendChild(clone);
        }
    }
}

function main(){
    En.value = (Math.round(En.value) || "")
    Em.value = (Math.round(Em.value)  || "")
    if (isNaN(Em.value)) {
        Em.value = ""
    }
    if (isNaN(En.value)) {
        En.value = ""
    }
    if (Em.value == "" || En.value == "") {
        out();
    }
    dupe(cok, Em.value, En.value);
    operator();
}

document.getElementById("Start").addEventListener('click', start);

Yuh.addEventListener("change", (e) => {
    if (e.target === document.getElementById("Op")){
        document.getElementById("Text").style.visibility = "Hidden";
        if (cuk.contains(cuk.querySelector(".Output"))){
            cuk.replaceChildren();
        }    
    }
    if (Yuh.contains(document.getElementById("Y"))) {
        if (e.target === document.getElementById("Y")) En.value = document.getElementById("Y").value
        if (e.target === En) document.getElementById("Y").value = En.value

    }

     if (document.getElementById("Op").value === "Determinant") {
        if (e.target === Em) En.value = Em.value;
        if (e.target === En) Em.value = En.value;
    }
    main();
})
Yuh.addEventListener("focusout", main)
Yuh.addEventListener("change", () => {
    if (document.getElementById("Op").value === "Determinant") Em.value=En.value
    main();
})