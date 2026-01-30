// Section 8: Prints integers from 1 to the inserted number
function printNum() {
    var getValue = document.getElementById("printNum").value
    var value = Math.trunc(getValue)

    document.getElementById('textHolder').textContent = ""

    if (value !== "" && !isNaN(Number(value))) {
        for (let i = 1; i <= value; i++) {
            document.getElementById("textHolder").textContent += ` ${i}`
        }
    }
}
