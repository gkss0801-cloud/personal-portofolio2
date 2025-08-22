document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Prevent the form from submitting normally
            event.preventDefault();

            // Display the success message
            successMessage.style.display = 'block';

            // Reset the form fields after a short delay
            setTimeout(() => {
                contactForm.reset();
                successMessage.style.display = 'none'; // Optional: hide message after a few seconds
            }, 3000); // 3000 milliseconds = 3 seconds
        });
    }
});