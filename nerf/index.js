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
//netlify se nepovedlo prihlasit z duvodu velkeho poctu prihlasovani

const prepinac1 = document.getElementById("scope");

const prepinac2 = document.getElementById("magazine");

const obrazek = document.getElementById("nerfimg");

prepinac1.addEventListener("change", prepniObrazek);
prepinac2.addEventListener("change", prepniObrazek);

function prepniObrazek(event) {

    if(prepinac1.checked) {
        if(prepinac2.checked) {
            obrazek.src = "RapidStrikeWithScopeAndMagazine.png"
        } else {
        obrazek.src = "RapidStrikeWithScope.png";
        }
    } else if(prepinac2.checked) {
        obrazek.src = "RapidStrikeWithMagazine.png"
    } else {
        obrazek.src = "RapidStrike.png";
    }
}