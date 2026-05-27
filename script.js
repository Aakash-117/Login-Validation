const validUsers = {
    'Aakash': 'aakash123',
    'Teja': 'teja123'
};

function validateLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');
    const successMessage = document.getElementById('success-message');
    
    errorMessage.textContent = '';
    successMessage.textContent = '';

    if (username === '' || password === '') {
        errorMessage.textContent = 'Please enter both username and password.';
        return false; 
    }   
    
    if (validUsers[username] && validUsers[username] === password) {
        successMessage.textContent = 'Login successful!';
        localStorage.setItem('loggedInUser', username);
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 1000);
        return true;
    }
    
    errorMessage.textContent = 'Invalid username or password.';
    return false; 
}

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            validateLogin();
        });
    }
});   