const codeSource = document.getElementById('code-source');
const textDisplay = document.getElementById('text-display');
const userInput = document.getElementById('user-input');
const typingBox = document.getElementById('typing-box');

function setBrightness(level) {
    typingBox.setAttribute('data-brightness', level);
}

userInput.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = this.selectionStart;
        const end = this.selectionEnd;
        this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
        this.selectionStart = this.selectionEnd = start + 4;
        updateDisplay();
    }
});

function updateDisplay() {
    const targetCode = codeSource.value;
    const typedCode = userInput.value;
    let resultHTML = '';

    for (let i = 0; i < targetCode.length; i++) {
        let char = targetCode[i];
        let className = "untyped";

        if (i < typedCode.length) {
            className = (typedCode[i] === char) ? "correct" : "incorrect";
        } else if (i === typedCode.length) {
            className = "current";
        }

        if (char === "\n") {
            resultHTML += `<span class="${className}">\n</span>`;
        } else {
            let displayChar = char === " " ? "&nbsp;" : char;
            resultHTML += `<span class="${className}">${displayChar}</span>`;
        }
    }

    textDisplay.innerHTML = resultHTML;

    if (typedCode === targetCode && targetCode.length > 0) {
        setTimeout(() => {
            userInput.value = "";
            updateDisplay();
        }, 300);
    }
}

codeSource.addEventListener('input', () => {
    userInput.value = "";
    updateDisplay();
});

userInput.addEventListener('input', updateDisplay);

updateDisplay();