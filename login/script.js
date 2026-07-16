   
   
   
   
   
   
const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
}); 



const signUpForm = document.querySelector('.form-container.sign-up form');
signUpForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission

    const nameInput = signUpForm.querySelector('input[type="text"]');
    const emailInput = signUpForm.querySelector('input[type="email"]');
    const passwordInput = signUpForm.querySelector('input[type="password"]');

    let isValid = true;

    // Name validation
    if (nameInput.value.trim() === '') {
        alert('Please enter your name.');
        isValid = false;
    }

    // Email validation
    if (emailInput.value.trim() === '') {
        alert('Please enter your email.');
        isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        alert('Please enter a valid email address.');
        isValid = false;
    }

    // Password validation
    if (passwordInput.value.trim() === '') {
        alert('Please enter a password.');
        isValid = false;
    } else if (passwordInput.value.length < 6) {
        alert('Password must be at least 6 characters long.');
        isValid = false;
    }

    if (isValid) {
     
        alert('Sign Up successful! (This is a demo, no actual submission)');
        signUpForm.submit(); 
    }
});


const signInForm = document.querySelector('.form-container.sign-in form');
signInForm.addEventListener('submit', (event) => {
    event.preventDefault(); 

    const emailInput = signInForm.querySelector('input[type="email"]');
    const passwordInput = signInForm.querySelector('input[type="password"]');

    let isValid = true;

    
    if (emailInput.value.trim() === '') {
        alert('Please enter your email.');
        isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        alert('Please enter a valid email address.');
        isValid = false;
    }

    if (passwordInput.value.trim() === '') {
        alert('Please enter your password.');
        isValid = false;
    }

    if (isValid) {
       
        alert('Sign In successful! (This is a demo, no actual submission)');
        signInForm.submit(); 
    }
});


function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}








