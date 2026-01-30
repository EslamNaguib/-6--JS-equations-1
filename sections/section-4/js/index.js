// Section 4: Insert an integer and then print Positive or Negative
function numSign() {
    var getValue = document.getElementById("enterInput").value
    var convToInteger = Math.trunc(getValue)

    if (convToInteger > 0) {
        document.getElementById("textHolder").textContent = "Positive"
    } else if (convToInteger == 0) {
        document.getElementById("textHolder").textContent = "Zero isn't what we looking for 😅"
    } else {
        document.getElementById("textHolder").textContent = "Negative"
    }
}
