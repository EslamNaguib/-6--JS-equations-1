// Section 5: Insert an integer and then print "max" & "min" Number
function getMaxAndMin() {
    var Value1 = document.getElementById("enterInput1").value
    var result1 = Math.trunc(Value1)
    var Value2 = document.getElementById("enterInput2").value
    var result2 = Math.trunc(Value2)
    var Value3 = document.getElementById("enterInput3").value
    var result3 = Math.trunc(Value3)

    if (result1 > result2 && result1 > result3) {
        document.getElementById("max").textContent = `Max num is : ${result1}`
    } else if (result2 > result1 && result2 > result3) {
        document.getElementById("max").textContent = `Max num is : ${result2}`
    } else if (result3 > result2 && result3 > result1) {
        document.getElementById("max").textContent = `Max num is : ${result3}`
    } else {
        document.getElementById("max").textContent = "insert the numbers to compair"
    }

    if (result1 < result2 && result1 < result3) {
        document.getElementById("min").textContent = `Min Num is : ${result1}`
    } else if (result2 < result1 && result2 < result3) {
        document.getElementById("min").textContent = `Min Num is : ${result2}`
    } else if (result3 < result1 && result3 < result2) {
        document.getElementById("min").textContent = `Min Num is : ${result3}`
    }
}
