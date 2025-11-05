/**
 * Generic function to display a message on button click.
 * Used for all non-navigation button click handlers for consistency.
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
    event.target.reset(); 
}

/**
 * Handles register form submission (on register.html)
 */
function handleRegister(event) {
    event.preventDefault();
    showAlert('Registration attempted for user: ' + event.target.elements.username.value);
    event.target.reset();
}

/**
 * Handles the room booking form submission (on detail pages)
 */
function handleBooking(event) {
    event.preventDefault();
    const roomName = document.querySelector('.room-title-content h1').textContent;
    const checkIn = event.target.elements['check-in'].value;
    const checkOut = event.target.elements['check-out'].value;
    
    // Simple validation
    if (!checkIn || !checkOut) {
        showAlert("Please select both Check-In and Check-Out dates.");
        return;
    }

    showAlert(`Booking confirmed for ${roomName} from ${checkIn} to ${checkOut}. Thank you!`);
    event.target.reset();
}