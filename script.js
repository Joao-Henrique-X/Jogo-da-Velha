const blocos = document.querySelectorAll(".teste");
const titulo = document.getElementById("titulo");
const eliminados = new Set();

// Jogador clica no bloco

function eliminarBloco(id) {
    const bloco = blocos[id];
    marcarBloco(bloco, "X", "green");

    eliminados.add(id);

    if (valida("X")) {
        titulo.textContent = "Você Venceu!";
        desabilitarTudo();
        return;
    }

    if (eliminados.size < blocos.length) {
        setTimeout(maquina, 300);
    } else {
        titulo.textContent = "Jogo Finalizado!";
        desabilitarTudo();
    }
}

// Função para marcar o bloco / jogador ou máquina

function marcarBloco(bloco, simbolo, cor) {
    bloco.textContent = simbolo;
    bloco.style.backgroundColor = cor;
    bloco.style.color = "white";
    bloco.disabled = true;
}

// Iniciar o jogo

function começar() {
    blocos.forEach(b => b.disabled = false);
    document.getElementById("start").style.display = "none";
    titulo.textContent = "Selecione um Quadrado";
}

// Reiniciar o jogo

function reinicia() {
    blocos.forEach(b => {
        b.textContent = "";
        b.style.backgroundColor = "";
        b.disabled = true;
    });

    eliminados.clear();
    document.getElementById("reinicia").querySelector("button").hidden = true;
    document.getElementById("start").style.display = "block";
    titulo.textContent = "Bem Vindo ao Jogo da Velha !";
}

// Desabilita todos os blocos e mostra botão reiniciar

function desabilitarTudo() {
    blocos.forEach(b => b.disabled = true);
    const btnReinicia = document.getElementById("reinicia").querySelector("button");
    btnReinicia.hidden = false;
    btnReinicia.disabled = false;
}

// Verifica vitória

function valida(simbolo) {
    const grid = Array.from(blocos).map(b => b.textContent);

    const linhasVitoria = [
        [0,1,2], [3,4,5], [6,7,8], // linhas
        [0,3,6], [1,4,7], [2,5,8], // colunas
        [0,4,8], [2,4,6]           // diagonais
    ];

    return linhasVitoria.some(comb =>
        comb.every(i => grid[i] === simbolo)
    );
}

// Movimento da máquina

function maquina() {
    const escolhas = Array.from(blocos)
        .map((_, i) => i)
        .filter(i => !eliminados.has(i));

    if (escolhas.length === 0) return;

    const id = escolhas[Math.floor(Math.random() * escolhas.length)];
    const bloco = blocos[id];

    marcarBloco(bloco, "O", "red");
    eliminados.add(id);

    if (valida("O")) {
        titulo.textContent = "Você Perdeu!";
        desabilitarTudo();
    }
}
