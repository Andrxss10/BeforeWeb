const form = document.getElementById('loginForm') as HTMLFormElement;
const usernameInput = document.getElementById('email') as HTMLInputElement;
const passwordInput = document.getElementById('password') as HTMLInputElement;
const message = document.getElementById('message') as HTMLParagraphElement;

form.addEventListener('submit', (e: Event) => {
	e.preventDefault();

	const username: string = usernameInput.value;
	const password: string = passwordInput.value;

	if (username === "andres@gmail.com" && password === "123hola"){
		message.textContent = "Login Exitoso. ¡Bienvenido Andrés!";
		message.style.color = "green";
	} else {
		message.textContent = "Login Fallido. ¡Intenta nuevamente!";
		message.style.color = "red";
	}
});
