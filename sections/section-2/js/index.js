// Section 2: Insert a number can be divided by 3 or 4
function enterNum() {
    var getNum = document.getElementById("enterInput").value

    if (getNum && getNum % 3 === 0 && getNum % 4 === 0) {
        document.getElementById('textHolder').textContent = "Yes"
    }
    else {
        document.getElementById('textHolder').textContent = "No"
    }
}
