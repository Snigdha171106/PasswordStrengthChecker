let length = 12;

function updateLength(val) {
    length = val;
    document.getElementById("lenVal").innerText = val;
}

function checkStrength() {
    let pass = document.getElementById("password").value;
    let bar = document.getElementById("bar");
    let text = document.getElementById("strengthText");

    let strength = 0;

    let len = pass.length >= 6;
    let upper = /[A-Z]/.test(pass);
    let num = /[0-9]/.test(pass);
    let sym = /[^A-Za-z0-9]/.test(pass);

    document.getElementById("len").innerText = len ? "✔ At least 6 characters" : "❌ At least 6 characters";
    document.getElementById("upper").innerText = upper ? "✔ Uppercase letter" : "❌ Uppercase letter";
    document.getElementById("num").innerText = num ? "✔ Number" : "❌ Number";
    document.getElementById("sym").innerText = sym ? "✔ Special character" : "❌ Special character";

    strength = [len, upper, num, sym].filter(Boolean).length;

    if (pass.length === 0) {
        bar.style.width = "0%";
        text.innerText = "";
        return;
    }

    if (strength <= 1) {
        bar.style.width = "30%";
        bar.style.background = "red";
        text.innerText = "❌ Weak Password";
    }
    else if (strength <= 3) {
        bar.style.width = "65%";
        bar.style.background = "orange";
        text.innerText = "⚠️ Medium Password";
    }
    else {
        bar.style.width = "100%";
        bar.style.background = "lime";
        text.innerText = "✅ Strong Password";
    }
}

function generatePassword() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%!";
    let pass = "";

    for (let i = 0; i < length; i++) {
        pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById("password").value = pass;
    checkStrength();
}

function copyPassword() {
    let pass = document.getElementById("password");
    pass.select();
    document.execCommand("copy");
    alert("Password copied!");
}

function togglePassword() {
    let pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}
