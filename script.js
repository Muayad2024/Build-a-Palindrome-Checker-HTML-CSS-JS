const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");

function checkPalindrome() {
  const originalText = textInput.value;

  // 1. Check for empty input
  if (originalText === "") {
    alert("Please input a value");
    return;
  }

  // 2. Clean the string: remove all non-alphanumeric characters and convert to lowercase
  const cleanedText = originalText.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

  // 3. Reverse the cleaned string
  const reversedText = cleanedText.split("").reverse().join("");

  // 4. Compare and display result
  if (cleanedText === reversedText) {
    result.textContent = `${originalText} is a palindrome.`;
    result.className = "is-palindrome";
  } else {
    result.textContent = `${originalText} is not a palindrome.`;
    result.className = "not-palindrome";
  }
}

// Add click event listener to the button
checkBtn.addEventListener("click", checkPalindrome);