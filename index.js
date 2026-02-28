const email = document.getElementById('email');
const password = document.getElementById('password');

const signup = async () => {
    await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email.value,
            password: password.value
        })
    });
    alert("User Created !");
}

const signin = async () => {
    const response = await fetch("http://localhost:3000/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            email: email.value,
            password: password.value,
        })
    });
    const data = await response.json();
    localStorage.setItem("token", data.token);
    alert("Logged in");
}