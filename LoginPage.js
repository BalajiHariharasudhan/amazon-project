
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const errorMessage = document.getElementById('error-message');
    
    loginForm.addEventListener('submit', (event) => {
        const emailValue = emailInput.value.trim();
        
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
        const phoneRegex = /^[0-9]{10}$/;
        
        if (!emailRegex.test(emailValue) && !phoneRegex.test(emailValue)) {
            
            errorMessage.style.display = 'block';
            errorMessage.textContent = 'Please enter a valid email or phone number.';
            
           
            event.preventDefault();
        } else {
           
            errorMessage.style.display = 'none';
        }
    });
});


const form = document.getElementById('loginForm');
const passwordInput = document.getElementById('password');
const passwordError = document.getElementById('password-error');

form.addEventListener('submit', (event) => {
    const passwordValue = passwordInput.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(passwordValue)) {
        event.preventDefault();
        passwordError.style.display = 'block'; 
    } else {
        passwordError.style.display = 'none'; 
    }
});