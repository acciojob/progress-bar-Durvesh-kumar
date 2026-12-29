//your JS code here. If required.

for (let i = 0; i < 5; i++) {
    const span = document.createElement("span");
    span.classList.add("circle");
    span.id = `circle-${i+1}`;
    document.querySelector(".circles-container").appendChild(span);
}

// Get all the circles
const circles = document.querySelectorAll(".circle");

// current step variable to keep track of the current progress
let currentStep = 1; // Initialize with the current step (e.g., 1 for the first step)      

// Function to update the progress bar based on the current step
function updateProgressBar(currentStep) {
    circles.forEach((circle, index) => {
        if (index < currentStep) {
            circle.classList.add("active");
        } else {
            circle.classList.remove("active");
        }
    });
}

// Example usage: Update the progress bar to step 3
updateProgressBar(currentStep);

// You can call the updateProgressBar function with different step values to see the progress bar update accordingly. For example:
// updateProgressBar(1); // Updates to step 1
// updateProgressBar(2); // Updates to step 2
// updateProgressBar(4); // Updates to step 4
// updateProgressBar(5); // Updates to step 5

// Create Previous and Next buttons
const prevBtn = document.createElement("button");
prevBtn.id = "prev";
prevBtn.disabled = true; // Initially disable the Previous button since we are at step 1

prevBtn.textContent = "Previous";
prevBtn.onclick = () => {
    if (currentStep > 0) {
        currentStep--;
        updateProgressBar(currentStep);
        nextBtn.disabled = currentStep === 5; // Enable Next button if we are not at step 5
        prevBtn.disabled = currentStep === 0; // Disable Previous button if we are at step 0
    }
};
document.querySelector(".button-container").appendChild(prevBtn);

const nextBtn = document.createElement("button");
nextBtn.textContent = "Next";
nextBtn.id = "next";
nextBtn.style.marginLeft = "10px"; // Add some spacing between buttons
nextBtn.onclick = () => {
    if (currentStep < 5) {
        currentStep++;
        updateProgressBar(currentStep);
        prevBtn.disabled = currentStep === 0; // Enable Previous button if we are not at step 0
        nextBtn.disabled = currentStep === 5; // Disable Next button if we are at step 5
    }
};
document.querySelector(".button-container").appendChild(nextBtn);

// Optional: Add some styling for the circles and active state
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

`;
document.head.appendChild(style);

// Optional: Add some styling for the reset button
const buttonStyle = document.createElement("style");
buttonStyle.textContent = `

    button {
        padding: 10px 20px;
        background-color: #007bff;
        color: white;
        border: none; 
        border-radius: 5px;
        cursor: pointer;
    }
    button:hover {
        background-color: #0056b3;
    }
`;
document.head.appendChild(buttonStyle);

// Optional: Add some styling for the body
const bodyStyle = document.createElement("style");
bodyStyle.textContent = `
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
document.head.appendChild(bodyStyle);   