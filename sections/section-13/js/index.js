// Section 13: Print the number of days in the month that is inserted
function calcDays() {
    var getValue = document.getElementById("month").value
    var month1 = [1, 3, 5, 7, 8, 10, 12]
    var month2 = [4, 6, 9, 11]
    var month3 = [2]

    if (month1.includes(Number(getValue))) {
        document.getElementById("textHolder").textContent = "this month is 31 days"
    } else if (month2.includes(Number(getValue))) {
        document.getElementById("textHolder").textContent = "this month is 30 days"
    } else if (month3.includes(Number(getValue))) {
        document.getElementById("textHolder").textContent = "this month is 28 days"
    } else {
        document.getElementById("textHolder").textContent = "Please insert a valid month (1 - 12)"
    }
}
