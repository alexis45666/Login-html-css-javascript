// Credenciales de prueba
const validUsers = [
  { username: "admin", password: "admin123" },
  { username: "user", password: "user123" },
  { username: "test", password: "test123" }
];

// Manejar el submit del formulario
document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Evitar que recargue la pagina
  
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const messageDiv = document.getElementById("message");
  
  // Buscar si el usuario existe
  const user = validUsers.find(u => u.username === username && u.password === password);
  
  if (user) {
    // Login exitoso
    messageDiv.textContent = "Login exitoso! Bienvenido, " + username;
    messageDiv.className = "message success";
    
    // Limpiar campos
    document.getElementById("loginForm").reset();
    
    // Guardar en localStorage (simula sesion)
    localStorage.setItem("loggedUser", username);
    
  } else {
    // Login fallido
    messageDiv.textContent = "Usuario o password incorrectos";
    messageDiv.className = "message error";
    
    // Limpiar el campo de password
    document.getElementById("password").value = "";
  }
});

// Limpiar mensaje al escribir
document.getElementById("username").addEventListener("input", function() {
  document.getElementById("message").textContent = "";
  document.getElementById("message").className = "message";
});

document.getElementById("password").addEventListener("input", function() {
  document.getElementById("message").textContent = "";
  document.getElementById("message").className = "message";
});

// Verificar sesion previa al cargar
window.addEventListener("load", function() {
  const savedUser = localStorage.getItem("loggedUser");
  if (savedUser) {
    const messageDiv = document.getElementById("message");
    messageDiv.textContent = "Sesion previa: " + savedUser;
    messageDiv.className = "message info";
  }
});
