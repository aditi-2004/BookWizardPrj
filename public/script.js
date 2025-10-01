const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');
const signInBtn = document.getElementById('signInButton'); 
const homePage = document.getElementById('homePage');
const loginBtnHome = document.getElementById('loginBtnHome'); // On home page
const userStatus = document.getElementById('userStatus'); // On home page
const logoutBtn = document.getElementById('logoutBtn'); // On home page

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

// Event listener for the Sign In button
signInBtn.addEventListener('click', (event) => {
    event.preventDefault(); // Prevents the form submission
    localStorage.setItem('loggedIn', true); // Set logged in state
    window.location.href = "http://localhost:3000/"; // Redirect to your main site
});

// On page load, check login state and update UI accordingly
window.addEventListener('load', () => {
    const loggedIn = localStorage.getItem('loggedIn');
    if (loggedIn) {
        // Display home page content and update UI
        if (loginBtnHome) loginBtnHome.style.display = 'none'; // Hide the login button
        if (userStatus) userStatus.textContent = 'Basic User'; // Show "Basic User" text
        if (logoutBtn) logoutBtn.style.display = 'block'; // Show logout button
        homePage.style.display = 'block'; // Show home page content
    } else {
        // Ensure the home page content is hidden
        homePage.style.display = 'none'; 
    }
});

// Event listener for the Logout button
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('loggedIn'); // Clear logged-in state
        window.location.href = "http://localhost:3000/"; // Redirect to home page
    });
}
