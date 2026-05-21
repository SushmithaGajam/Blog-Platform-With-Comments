const AUTH_API = "http://localhost:5000/api/auth";

async function registerUser() {

  const name = document.getElementById("name").value;

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  const response = await fetch(`${AUTH_API}/register`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      name,
      email,
      password
    })
  });

  const data = await response.json();

  localStorage.setItem("token",data.token);

  window.location.href = "index.html";
}

async function loginUser() {

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  const response = await fetch(`${AUTH_API}/login`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      email,
      password
    })
  });

  const data = await response.json();

  localStorage.setItem("token",data.token);

  window.location.href = "index.html";
}