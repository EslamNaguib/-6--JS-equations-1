// Section 11: Insert two numbers and get the power of the first one
function powerNumber() {
    var getValue1 = document.getElementById("number").value
    var getValue2 = document.getElementById("power").value
    var power = Math.pow(getValue1, getValue2)

    if (getValue1 !== "" && getValue2 !== "" && !isNaN(Number(getValue1)) && !isNaN(Number(getValue2))) {
        document.getElementById("textHolder").textContent = `${power}`
    } else {
        document.getElementById("textHolder").textContent = "Please insert numbers"
    }
}
