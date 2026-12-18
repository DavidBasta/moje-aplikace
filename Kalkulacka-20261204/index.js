if("serviceWorker" in navigator) {
    window.addEventListener("load", ()=> {
        navigator.serviceWorker.register("sw.js")
        .then(registration => {
            console.log("SW registered");
        })
        .catch(error => {
            console.log("SW registration failed: ", error);
        });
    });
}

function pocitej() {
    let C = parseFloat(document.getElementById("C").value);
    let V = parseFloat(document.getElementById("V").value);
    let F = parseFloat(document.getElementById("F").value);

    let problem = "";

    // Kontrola, že jsou vyplněné právě dvě hodnoty
    let pocet = [C, V, F].filter(x => !isNaN(x)).length;

    if (pocet !== 2) {
        problem = "Vyplň právě dvě pole!";
    }
    else if (isNaN(C)) {
        C = V * F;
    }
    else if (isNaN(V)) {
        if (F === 0) {
            problem = "Nelze dělit nulou!";
        } else {
            V = C / F;
        }
    }
    else if (isNaN(F)) {
        if (V === 0) {
            problem = "Nelze dělit nulou!";
        } else {
            F = C / V;
        }
    }

    // Výpis výsledků
    document.getElementById("problem").innerText = problem;

    if (problem === "") {
        document.getElementById("C").value = C;
        document.getElementById("V").value = V;
        document.getElementById("F").value = F;
    }
}