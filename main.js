const message = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi dolore maxime consequatur quasi, consequuntur a adipisci earum obcaecati debitis qui voluptatum aspernatur ipsam iure sint laboriosam excepturi doloribus, minima ad.";
const copyContainer = document.getElementById("copyThis");
const field = document.getElementById("field");

// Initialize characters
let charSpans = message.split('').map((char, index) => {
    return `<span class="char" id="el_${index}">${char}</span>`;
}).join('');

copyContainer.innerHTML = charSpans;

let timerStarted = false;
let startTime;
const arrSeq = message.split("");

function updateDemo() {
    const typedValue = field.value;
    const typedChars = typedValue.split("");

    // Update character counts
    document.getElementById("displayTime").textContent = typedValue.length;

    // Loop through all character spans to update colors
    arrSeq.forEach((char, i) => {
        const charSpan = document.getElementById(`el_${i}`);
        const typedChar = typedChars[i];

        if (typedChar == null) {
            charSpan.classList.remove("correct", "incorrect");
        } else if (typedChar === char) {
            charSpan.classList.add("correct");
            charSpan.classList.remove("incorrect");
        } else {
            charSpan.classList.add("incorrect");
            charSpan.classList.remove("correct");
        }
    });
}

field.addEventListener("input", () => {
    if (!timerStarted) {
        startTime = Date.now();
        timerStarted = true;
    }
    updateDemo();
});

field.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && timerStarted) {
        let endTime = Date.now();
        timerStarted = false;
        
        let totalTimeSeconds = ((endTime - startTime) / 1000).toFixed(2);
        document.getElementById("haha").textContent = `${totalTimeSeconds}s`;

        // Calculate accuracy
        let correctCount = 0;
        const typedChars = field.value.split("");
        typedChars.forEach((char, i) => {
            if (char === arrSeq[i]) correctCount++;
        });

        document.getElementById("correctChars").textContent = 
            `${Math.round((correctCount / typedChars.length) * 100)}%`;
    }
});

// Focus input whenever user clicks the typing area
document.addEventListener("click", () => field.focus());