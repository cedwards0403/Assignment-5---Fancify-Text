// Cameron Edwards

function biggerButtonPress() {
    document.getElementById("myTextArea").style.fontSize = "24pt";
}

function updateTextStyle() {
    let text = document.getElementById("myTextArea");
    let shouldFancify = fancy.checked;
    if (shouldFancify) {
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    } else {
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
    }
}

function mooButtonPress() {
    let text = document.getElementById("myTextArea").value;
    text = text.toUpperCase();
    let words = text.split(" ");
    let endingPunctuation = [".", "!", "?"];
    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        let lastChar = word.charAt(word.length - 1);
        if (endingPunctuation.includes(lastChar)) {
            word = word.slice(0, -1);
            words[i] = word + "-MOO" + lastChar;
        }
    }
    document.getElementById("myTextArea").value = words.join(" ");
}