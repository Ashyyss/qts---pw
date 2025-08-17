function criarConta() {
  const usuario = document.getElementById("cadastroUsuario").value;
  const senha = document.getElementById("cadastroSenha").value;

  if (usuario && senha) {
    localStorage.setItem("usuario", usuario);
    localStorage.setItem("senha", senha);
    alert("Conta criada com sucesso!");
    window.location.href = "painel.html";
  } else {
    alert("Preencha todos os campos!");
  }
}

function login() {
  const usuario = document.getElementById("loginUsuario").value;
  const senha = document.getElementById("loginSenha").value;

  if (usuario === localStorage.getItem("usuario") && senha === localStorage.getItem("senha")) {
    window.location.href = "painel.html";
  } else {
    alert("Usuário ou senha incorretos!");
  }
}

function mudarNome() {
  const novoNome = document.getElementById("inputNome").value;
  if (novoNome) {
    localStorage.setItem("usuario", novoNome);
    document.getElementById("nomeUsuario").innerText = novoNome;
    alert("Nome alterado!");
  }
}

function mudarFoto() {
  const file = document.getElementById("inputFoto").files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      localStorage.setItem("fotoPerfil", e.target.result);
      document.getElementById("fotoPerfil").src = e.target.result;
    }
    reader.readAsDataURL(file);
  }
}

function sair() {
  window.location.href = "index.html";
}

// Ao carregar o painel, mostra os dados salvos
if (window.location.pathname.includes("painel.html")) {
  document.getElementById("nomeUsuario").innerText = localStorage.getItem("usuario") || "Usuário";
  if (localStorage.getItem("fotoPerfil")) {
    document.getElementById("fotoPerfil").src = localStorage.getItem("fotoPerfil");
  }
}
function login() {
  window.location.href = "painel.html";
}

function cadastrar() {
  window.location.href = "painel.html";
}

function alterarNome() {
  const novoNome = document.getElementById("novoNome").value;
  if (novoNome.trim() !== "") {
    document.getElementById("nomeUsuario").innerText = novoNome;
    document.getElementById("novoNome").value = "";
  }
}

function alterarFoto() {
  const input = document.getElementById("inputFoto");
  const foto = document.getElementById("fotoPerfil");

  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      foto.src = e.target.result;
    };
    reader.readAsDataURL(input.files[0]);
  }
}

function sair() {
  window.location.href = "index.html";
}
