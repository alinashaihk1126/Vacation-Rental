/**
 * Generic function to display an alert.
 * Used for all button click handlers for consistency.
 */
function showAlert(message) {
    alert(message);
}

/**
 * Handles the footer subscription form submission.
 */
function handleSubscribe(event) {
    event.preventDefault(); // Stop the default form submission
    const emailInput = event.target.elements.email;
    showAlert('Subscribed with ' + emailInput.value);
    event.target.reset(); // Clear the form
}

/**
 * Handles login form submission (on login.html)
 */
function handleLogin(event) {
    event.preventDefault();
    showAlert('Login attempted with email: ' + event.target.elements.email.value);
    // In a real application, you would send this data to a server
    event.target.reset(); 
}

/**
 * Handles register form submission (on register.html)
 */
function handleRegister(event) {
    event.preventDefault();
    showAlert('Registration attempted for user: ' + event.target.elements.username.value);
    // In a real application, you would send this data to a server
    event.target.reset();
}