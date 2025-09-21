// Get form and input elements
const form = document.getElementById('myForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

// Form submit event
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission
    
    // Reset previous errors
    clearErrors();
    
    // Validate each field
    let isValid = true;
    
    if (!validateName(nameInput.value)) {
        showError('nameError', 'Please enter a valid name');
        isValid = false;
    }
    
    if (!validateEmail(emailInput.value)) {
        showError('emailError', 'Please enter a valid email');
        isValid = false;
    }
    
    if (!validatePassword(passwordInput.value)) {
        showError('passwordError', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    // If all valid, submit form (or show success)
    if (isValid) {
        alert('Form submitted successfully!');
        form.reset();
    }
});

// Validation functions
function validateName(name) {
    return name.length >= 2; // At least 2 characters
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6; // At least 6 characters
}

// Helper functions
function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.textContent = '');
}