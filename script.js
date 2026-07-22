// Generate personalized greeting message
function generateGreeting() {
    const greetings = [
        "Thanks for visiting! I'm excited to share my work with you.",
        "Welcome! Feel free to explore my projects and get in touch.",
        "Hey there! So glad you stopped by. Check out what I've been building.",
        "Welcome aboard! Let's see what we can create together.",
        "Happy to have you here! Browse around and let's connect.",
    ];

    const timeOfDay = getTimeOfDay();
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];

    return `${timeOfDay} ${randomGreeting}`;
}

// Get time-based greeting
function getTimeOfDay() {
    const hour = new Date().getHours();

    if (hour < 12) {
        return "Good morning! 🌅";
    } else if (hour < 18) {
        return "Good afternoon! ☀️";
    } else {
        return "Good evening! 🌙";
    }
}

// Close greeting popup
function closeGreeting() {
    const popup = document.getElementById('greeting-popup');
    popup.classList.add('hidden');
}

// Initialize greeting on page load
window.addEventListener('load', () => {
    const message = document.getElementById('greeting-message');
    message.textContent = generateGreeting();
});

// Optional: Close popup when clicking outside of it
document.addEventListener('click', (e) => {
    const popup = document.getElementById('greeting-popup');
    const content = document.querySelector('.greeting-content');
    
    if (popup && !popup.classList.contains('hidden') && e.target === popup) {
        closeGreeting();
    }
});
