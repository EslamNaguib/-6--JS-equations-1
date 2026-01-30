// Section 10: Print only the even numbers from 1 to the inserted number
function printEven() {
    var getvalue = document.getElementById("printEven").value
    var value = Math.trunc(getvalue)

    // reset value before display other result
    document.getElementById('textHolder').textContent = ""

    if (value !== "" && !isNaN(Number(value))) {
        for (let i = 1; i <= value; i++) {
            if (i % 2 === 0) {
                document.getElementById("textHolder").textContent += ` ${[i]}`
            }
        }
    } else {
        document.getElementById("textHolder").textContent = "Please insert a number"
    }
}
