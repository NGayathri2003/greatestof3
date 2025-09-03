// Function to find the greatest of three numbers
function findGreatest() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const num3 = parseFloat(document.getElementById('num3').value);
    const resultDiv = document.getElementById('result');
    
    // Validation - check if all inputs are valid numbers
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        resultDiv.textContent = '❌ Please enter valid numbers in all fields!';
        resultDiv.classList.add('error');
        return;
    }
    
    // Remove error class if previously added
    resultDiv.classList.remove('error');
    
    // Method 1: Using Math.max (simplest approach)
    const greatest = Math.max(num1, num2, num3);
    
    // Method 2: Using if-else statements (alternative approach)
    // let greatest;
    // if (num1 >= num2 && num1 >= num3) {
    //     greatest = num1;
    // } else if (num2 >= num1 && num2 >= num3) {
    //     greatest = num2;
    // } else {
    //     greatest = num3;
    // }
    
    // Method 3: Using ternary operator (one-liner approach)
    // const greatest = (num1 >= num2) ? (num1 >= num3 ? num1 : num3) : (num2 >= num3 ? num2 : num3);
    
    // Display the result
    resultDiv.innerHTML = `✨ The greatest number is: <strong>${greatest}</strong>`;
    
    // Add smooth animation effect
    resultDiv.style.transform = 'scale(0.9)';
    setTimeout(() => {
        resultDiv.style.transform = 'scale(1)';
    }, 100);
}

// Alternative function using different logic
function findGreatestAlternative() {
    const numbers = [
        parseFloat(document.getElementById('num1').value),
        parseFloat(document.getElementById('num2').value),
        parseFloat(document.getElementById('num3').value)
    ];
    
    // Check for invalid inputs
    if (numbers.some(num => isNaN(num))) {
        document.getElementById('result').textContent = '❌ Please enter valid numbers!';
        return;
    }
    
    // Sort array and get the largest (last) element
    const greatest = numbers.sort((a, b) => b - a)[0];
    
    document.getElementById('result').innerHTML = `✨ Greatest: <strong>${greatest}</strong>`;
}

// Event listener for Enter key press
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        findGreatest();
    }
});

// Event listener for input validation (optional - real-time feedback)
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="number"]');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Remove any previous error styling when user starts typing
            const resultDiv = document.getElementById('result');
            if (resultDiv.classList.contains('error')) {
                resultDiv.classList.remove('error');
                resultDiv.textContent = 'Enter three numbers and click the button!';
            }
        });
    });
});

// Utility function to clear all inputs
function clearInputs() {
    document.getElementById('num1').value = '';
    document.getElementById('num2').value = '';
    document.getElementById('num3').value = '';
    document.getElementById('result').textContent = 'Enter three numbers and click the button!';
    document.getElementById('result').classList.remove('error');
}

// Export functions if using modules (optional)
// export { findGreatest, findGreatestAlternative, clearInputs };