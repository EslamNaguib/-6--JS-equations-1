// Section 1: Insert a number and print it
function enterNum() {
    var getNum = document.getElementById("enterInput").value

    if (!isNaN(getNum) && getNum !== "") {
        document.getElementById('textHolder').textContent = getNum
    } else {
        document.getElementById('textHolder').textContent = "I told you to insert a nubmer huh... 😏"
    }
    console.log(!isNaN(getNum));
}
