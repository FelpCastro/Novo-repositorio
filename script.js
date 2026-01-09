const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const mensagemErro = document.getElementById("mensagemErro");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (nameInput.value.trim() === ""|| email.value.trim() === ""|| password.value.trim() === "") {
        mensagemErro.textContent = "Preencha todos os campos.";
        mensagemErro.style.display = "block";
    } else {
        mensagemErro.style.display = "none";
        alert("Cadastro realizado com sucesso!");
        form.reset();
    }
    });