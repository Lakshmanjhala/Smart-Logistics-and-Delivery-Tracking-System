function login() {
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let msg = document.getElementById("loginMsg");


  let demoEmail = "admin@gmail.com";
  let demoPass = "1234";

  if (email === "" || password === "") {
    msg.innerHTML = "❗ Fill all fields";
    msg.style.color = "yellow";
    return;
  }

  if (email === demoEmail && password === demoPass) {
    msg.innerHTML = "✅ Login Successful";
    msg.style.color = "lightgreen";

    
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } else {
    msg.innerHTML = "❌ Invalid Credentials";
    msg.style.color = "red";
  }
}