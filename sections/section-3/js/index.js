// Section 3: Insert an integer and then print "max" Number
function getMax() {
    var Value1 = document.getElementById("enterInput1").value
    var Value2 = document.getElementById("enterInput2").value

    if (Value1 > Value2) {
        document.getElementById("textHolder").textContent = Math.trunc(Value1)
    } else {
        document.getElementById("textHolder").textContent = Math.trunc(Value2)
    }
}
