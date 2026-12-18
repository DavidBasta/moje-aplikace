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

const prepinac1 = document.getElementById("evil");
const prepinac2 = document.getElementById("darkmode");
const obrazek = document.getElementById("obrazek");

prepinac1.addEventListener("change", prepniObrazek);
function prepniObrazek(event) {
    if(prepinac1.checked) {
        obrazek.src ="TheOneRing02.png";
    } else {
        obrazek.src ="TheOneRing01.png";
    }
}

prepinac2.addEventListener("change", darkmode);
function darkmode(event) {
    if(prepinac2.checked) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    }
}