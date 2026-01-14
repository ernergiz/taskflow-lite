function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    if (!email || !password) {
        error.innerText = "E-posta ve şifre boş olamaz";
        return;
    }

    if (email === "admin@test.com" && password === "123456") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "/index.html";
    } else {
        error.innerText = "E-posta veya şifre hatalı";
    }
}
