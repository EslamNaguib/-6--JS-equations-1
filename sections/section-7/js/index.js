// Section 7: Insert a character and check if it's a vowel character or a consonant
var vowelChar = ["a", "e", "i", "o", "u"]

function vowelOrConst() {
    var getValue = document.getElementById("enterInput").value
    var value = getValue.toLowerCase()

    if (value === "" || !isNaN(value)) {
        document.getElementById("textHolder").textContent = `Please insert a character`
        return
    }

    if (vowelChar.includes(value)) {
        document.getElementById('textHolder').textContent = `"${value.toUpperCase()}" Is a vowel Char`
    } else {
        document.getElementById('textHolder').textContent = `"${value.toUpperCase()}" Is a Constant Char`
    }
}
