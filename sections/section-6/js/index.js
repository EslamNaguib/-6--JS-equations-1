// Section 6: Insert an integer and then print Odd or Even
function oddOrEven() {
    var getValue = document.getElementById("enterInput").value
    var convToInteger = Math.trunc(getValue)

    if (convToInteger % 2 === 0) {
        document.getElementById("textHolder").textContent = `This number is even`
    } else {
        document.getElementById("textHolder").textContent = `This number is odd`
    }
}
