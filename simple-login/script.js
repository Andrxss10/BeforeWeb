document.getElementById('loginForm').addEventListener('submit', function(e){
	e.preventDefault();
	const user = document.getElementById("email").value;
	const pass = document.getElementById("password").value;

	if (user === "andres@gmail.com" && pass === "123hola"){
		document.getElementById("message").textContent = "Login Exitoso. ¡Bienvenido Andrés!";
		document.getElementById("message").style.color = "green";
	} else {
		document.getElementById("message").textContent = "Login Fallido. ¡Intenta nuevamente!";
		document.getElementById("message").style.color = "red";
	}
});