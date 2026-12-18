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
    //stahneme operandy
    const op1 = parseFloat(document.getElementById("operand1").value);
    const op2 = parseFloat(document.getElementById("operand2").value);

    const operation = document.getElementById("operace").value;

    console.log("operand1 " +  op1);
    console.log("operand2 " +  op2);
    console.log("operace " +  operaion);
}