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

//promena s hodnotou citace
let counter = 0;
//konstanty s maximem a minimem
const MAX_COUNTER_VAL = 10;
const MIN_COUNTER_VAL = -10; 

function add() {
    if(counter<MAX_COUNTER_VAL) {
    //zvysime akt. hodnotu citace
    counter++;
    //najdeme span a zapiseme do nej novou hodnou
    document.getElementById("counter_span").innerText = counter;
    }
}

function sub() {
    if(counter>MIN_COUNTER_VAL) {
    //snizime akt. hodnotu citace
    counter--;
    //najdeme span a zapiseme do nej novou hodnou
    document.getElementById("counter_span").innerText = counter;
    }
}

function reset() {
    counter=0;
    document.getElementById("counter_span").innerText = counter;
}

function upravCounter(operation){
    let pom = 1;
    if(document.getElementById("double_check").checked) {
        pom = 2;
    }

switch(operation) {
    case "add":
        if(counter<MAX_COUNTER_VAL) {
            //zvysime akt. hodnotu citace
            counter = counter + pom;
            //najdeme span a zapiseme do nej novou hodnou
            document.getElementById("counter_span").innerText = counter;
            }
            break;
    case "sub":
        if(counter>MIN_COUNTER_VAL) {
            //snizime akt. hodnotu citace
            counter--;
            //najdeme span a zapiseme do nej novou hodnou
            document.getElementById("counter_span").innerText = counter;
            }
            break;
    case "reset":
        counter=0;
        document.getElementById("counter_span").innerText = counter;
        break;       
}
}

