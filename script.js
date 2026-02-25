// MUDE A SENHA AQUI
const senhaCorreta = "YOU"; // 

function verificarSenha() {
    const senha = document.getElementById("senha").value;

    if (senha === senhaCorreta) {
        document.getElementById("login").style.display = "none";
        document.getElementById("conteudo").classList.remove("hidden");
        iniciarCoracoes();
    } else {
        document.getElementById("erro").innerText = "Senha errada 🖤";
    }
}

let clique = 0;

function mostrarMensagem() {
    const surpresa = document.getElementById("surpresa");

  const frases = [
    "Você é minha noite estrelada em um mundo escuro. 🖤",
    "Amor, seu jeito, seu olhar, seu sorriso… tudo em você me prende de um jeito que eu nunca quero me soltar. Você é meu caos favorito, minha paz inesperada, minha escolha todos os dias. E se o mundo inteiro ficasse contra nós, eu ainda escolheria ficar ao seu lado. 🖤",
    "Se eu tivesse que escolher de novo, escolheria você em todas as vidas. ❤"
];

    surpresa.innerText = frases[clique];

    clique++;
    if (clique >= frases.length) {
        clique = 0;
    }
}


function iniciarCoracoes() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤";
heart.style.color = Math.random() > 0.5 ? "#ff0066" : "#9900ff";
        heart.style.animationDuration = (3 + Math.random() * 5) + "s";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 500);
}