let boxColor = "green";

function listenOnChangeButton() {
    const changeButton = document.getElementById("change-button");
    changeButton.addEventListener("click", changeColors);
}

function changeColors() {
    console.log(`Se pulsó el botón para cambiar el color del fondo a ${boxColor}`);
    const colorBox = document.getElementById("color-box");
    const colorBoxes = document.getElementById("color-boxes");

    if (boxColor == "green") {
        boxColor = "white";
        colorBox.style.backgroundColor = "green";
        colorBoxes.style.backgroundColor = "white";
        return;
    }

    boxColor = "green";
    colorBox.style.backgroundColor = "white";
    colorBoxes.style.backgroundColor = "green";
}

listenOnChangeButton();