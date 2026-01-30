// Section 9: Multiply the inserted number from 1 to 12
function muliplication() {
    var getValue = document.getElementById("muliplication").value
    var value = Math.trunc(getValue)

    document.getElementById('textHolder').textContent = ""

    if (value !== "" && !isNaN(Number(value))) {
        for (let i = 1; i <= 12; i++) {
            document.getElementById("textHolder").textContent += " " + i * value
        }
    } else {
        document.getElementById("textHolder").textContent += "Please insert a number"
    }
}
