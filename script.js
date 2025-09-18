// Part 1: Variable declarations and conditionals
var myVariable = 10;
let anotherVariable = 20;
const threshold = 15;

if (myVariable > threshold) {
    console.log("myVariable is greater than threshold");
} else {
    console.log("myVariable is less than or equal to threshold");
}

// Part 2: At least 2 custom functions
const add = function(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

console.log(add(5, 3));
console.log(multiply(4, 6));

// Part 3: At least 2 loop examples
for (let i = 0; i < 5; i++) {
    console.log("For loop iteration:", i);
}

let count = 0;
while (count < 3) {
    console.log("While loop count:", count);
    count++;
}

// Part 4: At least 3 DOM interactions & new requirements
document.addEventListener("DOMContentLoaded", function() {
    // Interactive Feature 1: Button click changes text and background
    const demoButton = document.getElementById("demoBtn");
    const demoText = document.getElementById("demoText");
    if (demoButton && demoText) {
        demoButton.addEventListener("click", function() {
            demoText.textContent = "Button was clicked!";
            document.body.style.backgroundColor = "#e0ffe0";
        });
    }

    // Interactive Feature 2: Input live preview
    const nameInput = document.getElementById("nameInput");
    const namePreview = document.getElementById("namePreview");
    if (nameInput && namePreview) {
        nameInput.addEventListener("input", function() {
            namePreview.textContent = "Preview: " + nameInput.value;
        });
    }

    // Custom Form Validation
    const myForm = document.getElementById("myForm");
    const emailInput = document.getElementById("emailInput");
    const errorMsg = document.getElementById("errorMsg");
    if (myForm && emailInput && errorMsg) {
        myForm.addEventListener("submit", function(e) {
            e.preventDefault();
            let valid = true;
            errorMsg.textContent = "";

            // Name validation: must not be empty
            if (nameInput.value.trim() === "") {
                valid = false;
                errorMsg.textContent += "Name is required. ";
            }

            // Email validation: basic pattern
            const emailPattern = /^[^@]+@[^@]+\.[^@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                valid = false;
                errorMsg.textContent += "Enter a valid email address.";
            }

            if (valid) {
                errorMsg.textContent = "Form submitted successfully!";
                errorMsg.style.color = "green";
                myForm.reset();
                namePreview.textContent = "";
            } else {
                errorMsg.style.color = "red";
            }
        });
    }
});