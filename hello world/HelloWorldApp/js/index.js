function toggleHello() {
    const resutlTag = document.getElementById("result_p");

    if (resutlTag.innerText == "Hello World!") {
        resutlTag.innerText = "Ahoj světe!";
    } else {
        resutlTag.innerText = "Hello World!";    
    }
}