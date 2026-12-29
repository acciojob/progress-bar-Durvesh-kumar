// Create 5 circles
for (let i = 0; i < 5; i++) {
    const span = document.createElement("span");
    span.classList.add("circle");
    span.id = `circle-${i + 1}`;

    // First circle active initially
    if (i === 0) {
        span.classList.add("active");
    }

    document.querySelector(".circles-container").appendChild(span);
}

// Get all circles
const circles = document.querySelectorAll(".circle");

// Initial step
let currentStep = 1;

// Update progress bar
function updateProgressBar(step) {
    circles.forEach((circle, index) => {
        if (index < step) {
            circle.classList.add("active");
        } else {
            circle.classList.remove("active");
        }
    });
}

// Previous Button
const prevBtn = document.createElement("button");
prevBtn.id = "prev";
prevBtn.textContent = "Previous";
prevBtn.disabled = true;

// Next Button
const nextBtn = document.createElement("button");
nextBtn.id = "next";
nextBtn.textContent = "Next";
nextBtn.style.marginLeft = "10px";
nextBtn.disabled = false;

// Update button states
function updateButtons() {
    prevBtn.disabled = currentStep === 1;
    nextBtn.disabled = currentStep === 5;
}

// Previous click
prevBtn.onclick = () => {
    if (currentStep > 1) {
        currentStep--;
        updateProgressBar(currentStep);
        updateButtons();
    }
};

// Next click
nextBtn.onclick = () => {
    if (currentStep < 5) {
        currentStep++;
        updateProgressBar(currentStep);
        updateButtons();
    }
};

// Append buttons
document.querySelector(".button-container").appendChild(prevBtn);
document.querySelector(".button-container").appendChild(nextBtn);

// Initialize
updateProgressBar(currentStep);
updateButtons();

// Circle styling
const style = document.createElement("style");

style.textContent = `
    .circles-container {
        display: flex;
        gap: 10px;
        margin-bottom: 20px;
    }

    .circle {
        width: 20px;
        height: 20px;
        border: 2px solid #ccc;
        border-radius: 50%;
        background-color: #f0f0f0;
    }

    .circle.active {
        background-color: #007bff;
        border-color: #007bff;
    }

    button {
        padding: 10px 20px;
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    }

    button:hover:not(:disabled) {
        background-color: #0056b3;
    }

    button:disabled {
        background-color: #ccc;
        cursor: not-allowed;
    }

    body {
        font-family: Arial, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
        margin: 0;
    }
`;

document.head.appendChild(style);