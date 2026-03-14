// const display = document.getElementById("display");

// function appendToDisplay(input) {
//     display.value += input;
// }

// function clearDisplay() {
//     display.value = "";
// }

// function passWord() {
//     const password = "156";
//     let guess = display.value;

//     if (guess !== password) {
//         display.value = "INCORRECT"
//     }
//     else {
//         display.value = "CORRECT!"
//     }
// }

// function comparing() {
//     passWord();
//  }

const display = document.getElementById("display");

function appendToDisplay(input) {
  // Only allow numbers and limit to 3 characters
  const actualValue = display.dataset.actualValue || "";
  if (actualValue.length < 3 && /^[0-9]$/.test(input)) {
    display.dataset.actualValue = actualValue + input;

    updateDisplayDots();

    if (display.dataset.actualValue.length === 3) {
      setTimeout(() => {
        passWord();
      }, 500);
    }
  }
}

function updateDisplayDots() {
  // Get the actual value from the dataset
  const actualValue = display.dataset.actualValue || "";
  display.value = "●".repeat(actualValue.length);
}

function clearDisplay() {
  display.value = "";
  delete display.dataset.actualValue;
}

function passWord() {
  const password = "156";
  const guess = display.dataset.actualValue || display.value;

  if (guess !== password) {
    display.value = "INCORRECT";
  } else {
    display.value = "CORRECT!";
  }
}

function comparing() {
  passWord();
}
