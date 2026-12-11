const lista = document.getElementById("lista-recados");
const form = document.getElementById("form-recado");
const inputNome = document.getElementById("nome");
const inputMensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");
const inputBusca = document.getElementById("busca");
const resumo = document.getElementById("resumo");
const erro = document.getElementById("erro-form");
const modalTexto = document.getElementById("modal-texto");
const botaoConfirmar = document.getElementById("confirmar-apagar");
const modal = new bootstrap.Modal(document.getElementById("modal-apagar"));

const elCarrossel = document.getElementById("carrossel");
const controles = document.getElementById("controles");
const posicao = document.getElementById("posicao");
new bootstrap.Carousel(elCarrossel, { interval: false, ride: false });

let todosRecados = [];
let idParaApagar = null;
let totalSlides = 0;

function atualizarPosicao(indice) {
    posicao.textContent = (indice + 1) + " / " + totalSlides;
}

elCarrossel.addEventListener("slid.bs.carousel", function (evento) {
    atualizarPosicao(evento.to);
});

async function carregarRecados() {
    try {
        const resposta = await fetch("/api/recados");
        todosRecados = await resposta.json();
        aplicarFiltro();
    } catch (e) {
        lista.textContent = "Não foi possível carregar os recados.";
    }
}
async function carregarContador() {
    try {
        const resposta = await fetch("/api/contador", { method: "POST" });
        const { total } = await resposta.json();
        document.getElementById("contador-visitantes").textContent = String(total).padStart(6, "0");
    } catch (e) {
        console.error("Erro ao carregar o contador:", e);
    }
}
function aplicarFiltro() {
    const termo = inputBusca.value.trim().toLowerCase();

    const filtrados = todosRecados.filter(function (recado) {
        return recado.nome.toLowerCase().includes(termo) ||
               recado.mensagem.toLowerCase().includes(termo);
    });

    resumo.textContent = filtrados.length + " de " + todosRecados.length + " recados";
    mostrarRecados(filtrados);
}
inputBusca.addEventListener("input", aplicarFiltro);

function formatarData(texto) {
    const data = new Date(texto.replace(" ", "T") + "Z");
    return data.toLocaleDateString("pt-BR");
}

function mostrarRecados(recados) {
    lista.innerHTML = "";
    totalSlides = recados.length;

    if (recados.length === 0) {
        const vazio = document.createElement("div");
        vazio.className = "carousel-item active";
        vazio.textContent = todosRecados.length === 0
            ? "Nenhum recado ainda. Seja o primeiro."
            : "Nenhum recado encontrado para essa busca.";
        lista.appendChild(vazio);
        controles.classList.add("d-none");
        posicao.textContent = "";
        return;
    }

    recados.forEach(function (recado, indice) {
        const slide = document.createElement("div");
        slide.className = "carousel-item" + (indice === 0 ? " active" : "");
        slide.dataset.id = recado.id;

        const card = document.createElement("article");
        card.className = "card recado";

        const topo = document.createElement("div");
        topo.className = "card-header";
        const nome = document.createElement("strong");
        nome.textContent = recado.nome;
        const id = document.createElement("span");
        id.className = "recado-id";
        id.textContent = "#" + String(recado.id).padStart(4, "0");
        topo.append(nome, id);

        const corpo = document.createElement("div");
        corpo.className = "card-body";
        const texto = document.createElement("p");
        texto.className = "card-text recado-texto";
        texto.textContent = recado.mensagem;
        corpo.appendChild(texto);

        const rodape = document.createElement("div");
        rodape.className = "card-footer";
        const data = document.createElement("span");
        data.textContent = formatarData(recado.criado_em);
        const botao = document.createElement("button");
        botao.className = "btn btn-apagar";
        botao.textContent = "apagar";
        botao.addEventListener("click", function () {
            pedirConfirmacao(recado);
        });
        rodape.append(data, botao);

        card.append(topo, corpo, rodape);
        slide.appendChild(card);
        lista.appendChild(slide);
    });

    controles.classList.toggle("d-none", recados.length < 2);
    atualizarPosicao(0);
}

// ---------- Modal de confirmação ----------
function pedirConfirmacao(recado) {
    idParaApagar = recado.id;
    modalTexto.textContent =
        "O recado #" + String(recado.id).padStart(4, "0") +
        " de " + recado.nome + " será apagado para sempre.";
    modal.show();
}

botaoConfirmar.addEventListener("click", async function () {
    if (idParaApagar === null) {
        return;
    }
    await fetch("/api/recados/" + idParaApagar, { method: "DELETE" });
    idParaApagar = null;
    modal.hide();
    carregarRecados();
});

inputMensagem.addEventListener("input", function () {
    contador.textContent = inputMensagem.value.length;
});

form.addEventListener("submit", async function (evento) {
    evento.preventDefault();
    erro.classList.add("d-none");

    inputNome.value = inputNome.value.trim();
    inputMensagem.value = inputMensagem.value.trim();

    if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
    }

    const resposta = await fetch("/api/recados", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nome: inputNome.value,
            mensagem: inputMensagem.value
        })
    });

    if (resposta.ok) {
        form.reset();
        form.classList.remove("was-validated");
        contador.textContent = "0";
        carregarRecados();
    } else {
        const dados = await resposta.json();
        erro.textContent = dados.erro || "Não foi possível enviar o recado.";
        erro.classList.remove("d-none");
    }
});
carregarContador();
carregarRecados();