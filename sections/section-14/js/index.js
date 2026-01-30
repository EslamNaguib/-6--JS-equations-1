// Section 14: Display the grade marks of five subjects
function gradeCalc() {
    var phy = Number(document.getElementById("physics").value)
    var chem = Number(document.getElementById("chemistry").value)
    var bio = Number(document.getElementById("biology").value)
    var math = Number(document.getElementById("mathmatics").value)
    var pc = Number(document.getElementById("computer").value)
    var result = document.getElementById("textHolder")

    var marks = (phy + chem + bio + math + pc) / 5

    switch (true) {
        case marks >= 90:
            return result.textContent = "A+"
        case marks >= 80:
            return result.textContent = "A"
        case marks >= 70:
            return result.textContent = "B"
        case marks >= 60:
            return result.textContent = "C"
        case marks >= 50:
            return result.textContent = "D"
        default:
            return result.textContent = "F";
    }
}
