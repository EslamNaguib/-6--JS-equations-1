// Section 12: Calculate the total marks and average marks and percentage of 5 subjects
function marksCalc() {
    var sub1 = Number(document.getElementById("subject1").value)
    var sub2 = Number(document.getElementById("subject2").value)
    var sub3 = Number(document.getElementById("subject3").value)
    var sub4 = Number(document.getElementById("subject4").value)
    var sub5 = Number(document.getElementById("subject5").value)
    var total = sub1 + sub2 + sub3 + sub4 + sub5
    var average = total / 5
    var percentage = total / 500 * 100

    // calc total marks
    document.getElementById("totalMarks").textContent = total

    // calc average marks
    document.getElementById("averageMarks").textContent = average

    // calc percentage
    document.getElementById("percentage").textContent = percentage
}
