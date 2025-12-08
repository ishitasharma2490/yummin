const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const email = loginForm.querySelector("input[type='email']").value;
    const password = loginForm.querySelector("input[type='password']").value;

   
    if (email === "" || password === "") {
        alert("Please fill in both fields!");
    } else {
        alert("Login successful! ✅ (Demo only)");
        loginForm.reset(); 
    }
});
