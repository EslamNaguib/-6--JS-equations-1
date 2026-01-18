// ^ [1] insert a number and print it.
// function enterNum() {
//     var getNum = document.getElementById("enterInput").value

//     if (!isNaN(getNum) && getNum !== "") {
//         document.getElementById('textHolder').textContent = getNum
//     } else {
//         document.getElementById('textHolder').textContent = "I told you to insert a nubmer huh... 😏"
//     }
//     console.log(!isNaN(getNum));
// }

// ^ [2] insert a number can be divided by 3 or 4.

// function enterNum() {
//     var getNum = document.getElementById("enterInput").value

//     if (getNum && getNum % 3 === 0 && getNum % 4 === 0) {
//         document.getElementById('textHolder').textContent = "Yes"
//     }
//     else {
//         document.getElementById('textHolder').textContent = "No"
//     }
// }

// ^ [3]  insert an integer and then print "max" Number.

// function getMax() {
//     var Value1 = document.getElementById("enterInput1").value
//     var Value2 = document.getElementById("enterInput2").value


//     if (Value1 > Value2) {
//         document.getElementById("textHolder").textContent = Math.trunc(Value1)
//     } else {
//         document.getElementById("textHolder").textContent = Math.trunc(Value2)
//     }
// }

// ^ [4]  insert an integer and then print Positive or Negative.

// function numSign() {
//     var getValue = document.getElementById("enterInput").value
//     var convToInteger = Math.trunc(getValue)


//     if (convToInteger > 0) {
//         document.getElementById("textHolder").textContent = "Positive"
//     } else if (convToInteger == 0) {
//         document.getElementById("textHolder").textContent = "Zero isn't what we looking for 😅"
//     } else {
//         document.getElementById("textHolder").textContent = "Negative"
//     }
// }

// ^ [5]  insert an integer and then print "max" & "min" Number.

// function getMaxAndMin() {
//     var Value1 = document.getElementById("enterInput1").value
//     var result1 = Math.trunc(Value1)
//     var Value2 = document.getElementById("enterInput2").value
//     var result2 = Math.trunc(Value2)
//     var Value3 = document.getElementById("enterInput3").value
//     var result3 = Math.trunc(Value3)


//     if (result1 > result2 && result1 > result3) {
//         document.getElementById("max").textContent = `Max num is : ${result1}`
//     } else if (result2 > result1 && result2 > result3) {
//         document.getElementById("max").textContent = `Max num is : ${result2}`
//     } else if (result3 > result2 && result3 > result1) {
//         document.getElementById("max").textContent = `Max num is : ${result3}`
//     } else {
//         document.getElementById("max").textContent = "insert the numbers to compair"
//     }

//     if (result1 < result2 && result1 < result3) {
//         document.getElementById("min").textContent = `Min Num is : ${result1}`
//     } else if (result2 < result1 && result2 < result3) {
//         document.getElementById("min").textContent = `Min Num is : ${result2}`
//     } else if (result3 < result1 && result3 < result2) {
//         document.getElementById("min").textContent = `Min Num is : ${result3}`
//     }
// }

// ^ [6]  insert an integer and then print "max" & "min" Number.

// function oddOrEven() {
//     var getValue = document.getElementById("enterInput").value
//     var convToInteger = Math.trunc(getValue)

//     if (convToInteger % 2 === 0) {
//         document.getElementById("textHolder").textContent = `This number is even`
//     } else {
//         document.getElementById("textHolder").textContent = `This number is odd`
//     }
// }

// ^ [7]  insert a character and check if it's a vowel character or a constant.

// var vowelChar = ["a", "e", "i", "o", "u"]

// function vowelOrConst() {
//     var getValue = document.getElementById("enterInput").value
//     var value = getValue.toLowerCase()

//     if (value === "" || !isNaN(value)) {
//         document.getElementById("textHolder").textContent = `Please insert a character`
//         return
//     }

//     if (vowelChar.includes(value)) {
//         document.getElementById('textHolder').textContent = `"${value.toUpperCase()}" Is a vowel Char`
//     } else {
//         document.getElementById('textHolder').textContent = `"${value.toUpperCase()}" Is a Constant Char`
//     }
// }


// ^ [8] prints integers from 1 to the inserted number.

// function printNum() {
//     var getValue = document.getElementById("printNum").value
//     var value = Math.trunc(getValue)

//     document.getElementById('textHolder').textContent = ""

//     if (value !== "" && !isNaN(Number(value))) {
//         for (let i = 1; i <= value; i++) {
//             document.getElementById("textHolder").textContent += ` ${i}`
//         }
//     }
// }


// ^ [9] multiply the inserted number from 1 to 12
// function muliplication() {
//     var getValue = document.getElementById("muliplication").value
//     var value = Math.trunc(getValue)

//     document.getElementById('textHolder').textContent = ""

//     if (value !== "" && !isNaN(Number(value))) {
//         for (let i = 1; i <= 12; i++) {
//             document.getElementById("textHolder").textContent += " " + i * value
//         }
//     } else {
//         document.getElementById("textHolder").textContent += "Please insert a number"
//     }
// }

// ^ [10] print only the even numbers from 1 to the inserted number.

// function printEven() {

//     var getvalue = document.getElementById("printEven").value
//     var value = Math.trunc(getvalue)

//     // reset value before display other result
//     document.getElementById('textHolder').textContent = ""

//     if (value !== "" && !isNaN(Number(value))) {
//         for (let i = 1; i <= value; i++) {
//             if (i % 2 === 0) {
//                 document.getElementById("textHolder").textContent += ` ${[i]}`
//             }
//         }
//     } else {
//         document.getElementById("textHolder").textContent = "Please insert a number"
//     }

// }


// ^ [11] insert two numbers and get the power of the first one.

// function powerNumber() {
//     var getValue1 = document.getElementById("number").value
//     var getValue2 = document.getElementById("power").value
//     var power = Math.pow(getValue1, getValue2)

//     if (getValue1 !== "" && getValue2 !== "" && !isNaN(Number(getValue1)) && !isNaN(Number(getValue2))) {
//         document.getElementById("textHolder").textContent = `${power}`
//     } else {
//         document.getElementById("textHolder").textContent = "Please insert numbers"
//     }
// }

// ^ [12] calculate the total marks and average marks and percentage of 3 subjects.

// function marksCalc() {
//     var sub1 = Number(document.getElementById("subject1").value)
//     var sub2 = Number(document.getElementById("subject2").value)
//     var sub3 = Number(document.getElementById("subject3").value)
//     var sub4 = Number(document.getElementById("subject4").value)
//     var sub5 = Number(document.getElementById("subject5").value)
//     var total = sub1 + sub2 + sub3 + sub4 + sub5
//     var average = total / 5
//     var percentage = total / 500 * 100

//     // calc total marks
//     document.getElementById("totalMarks").textContent = total

//     // calc average marks
//     document.getElementById("averageMarks").textContent = average

//     // calc percentage

//     document.getElementById("percentage").textContent = percentage
// }


// ^ [13] print the number of days in the mothn that inserted.

// function calcDays() {
//     var getValue = document.getElementById("month").value
//     var month1 = [1, 3, 5, 7, 8, 10, 12]
//     var month2 = [4, 6, 9, 11]
//     var month3 = [2]



//     if (month1.includes(Number(getValue))) {
//         document.getElementById("textHolder").textContent = "this month is 31 days"
//     } else if (month2.includes(Number(getValue))) {
//         document.getElementById("textHolder").textContent = "this month is 30 days"
//     } else if (month3.includes(Number(getValue))) {
//         document.getElementById("textHolder").textContent = "this month is 28 days"
//     } else {
//         document.getElementById("textHolder").textContent = "Please insert a valid month (1 - 12)"
//     }
// }


// ^ [14] display the grade marks of five subjects.


// function gradeCalc() {

//     var phy = Number(document.getElementById("physics").value)
//     var chem = Number(document.getElementById("chemistry").value)
//     var bio = Number(document.getElementById("biology").value)
//     var math = Number(document.getElementById("mathmatics").value)
//     var pc = Number(document.getElementById("computer").value)
//     var result = document.getElementById("textHolder")


//     var marks = (phy + chem + bio + math + pc) / 5

//     switch (true) {
//         case marks >= 90:
//             return result.textContent = "A+"
//         case marks >= 80:
//             return result.textContent = "A"
//         case marks >= 70:
//             return result.textContent = "B"
//         case marks >= 60:
//             return result.textContent = "C"
//         case marks >= 50:
//             return result.textContent = "D"
//         default:
//             return result.textContent = "F";
//     }
// }