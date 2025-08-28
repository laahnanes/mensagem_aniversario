//Tela inicial
document.getElementById("tela_inicial").style.display = "flex";

const noButton = document.getElementById("noButton");
noButton.addEventListener("mouseover", function(){
    const x = Math.random() * window.innerWidth * 0.7;
    const y = Math.random() * window.innerHeight * 0.7;
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;
});

function startJogo(){
    document.getElementById("tela_inicial").style.display = "none";
    document.getElementById("puzzletela").style.display = "flex";
    gerarPuzzle();
}

//Quebra-cabeça
function gerarPuzzle() {
    const grid = document.getElementById("puzzlegrid");
    grid.innerHTML = "";
    const imageUrl = "images/foto.jpg";
    let pieces = [];

    for (let i = 0; i < 16; i++) {
        const piece = document.createElement("div");
        piece.classList.add("puzzlepiece");
        piece.style.backgroundImage = `url('${imageUrl}')`;
        piece.style.backgroundPosition = `-${(i % 4) * 100}px -${Math.floor(i / 4) * 100}px`;
        piece.draggable = true;
        piece.dataset.index = i;
        piece.addEventListener("dragstart", onDragStart);
        piece.addEventListener("dragover", onDragOver);
        piece.addEventListener("drop", onDrop);
        pieces.push(piece);
    }

    // Embaralhar as peças de forma mais justa
    pieces = shuffleArray(pieces);

    pieces.forEach(piece => grid.appendChild(piece));
}

let draggedPiece = null;

function onDragStart(event) {
    draggedPiece = event.target;
}

function onDragOver(event) {
    event.preventDefault();
}

function onDrop(event) {
    event.preventDefault();
    const targetPiece = event.target;

    if (draggedPiece && targetPiece.classList.contains("puzzlepiece")) {
        // Troca apenas os estilos (mais eficiente)
        [draggedPiece.style.backgroundPosition, targetPiece.style.backgroundPosition] =
        [targetPiece.style.backgroundPosition, draggedPiece.style.backgroundPosition];

        [draggedPiece.dataset.index, targetPiece.dataset.index] =
        [targetPiece.dataset.index, draggedPiece.dataset.index];
    }
}

// Função para embaralhar um array de forma mais justa
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function verificarPuzzle(){
    const pieces = document.querySelectorAll(".puzzlepiece");
    let vitoria = true;

    for(let i = 0; i < pieces.length; i++){
        if(parseInt(pieces[i].dataset.index) !== i){
            vitoria = false;
            break;
        }
    }

    if(vitoria){
        document.getElementById("puzzletela").style.display = "none";
        document.getElementById("final").style.display = "flex";
        gerarCoracoes();
    } else {
        erroAlerta();
    }
}

function erroAlerta(){
    Swal.fire({
        title: "Algo está errado!",
        text: "Pensa mais um pouco!",
        icon: "error",
        confirmButtonText: "Voltar",
        background: "#e4c09b",
        color: "#fff",
        confirmButtonColor: "#F4A460"
    });
}

function gerarCoracoes() {
    const final = document.getElementById("final");

    for (let i = 0; i < 30; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";
        heart.style.backgroundColor = ["#f48fb1", "#f06292", "#ec407a"][Math.floor(Math.random()*3)];
        final.appendChild(heart);

        setTimeout(() => heart.remove(), 7000);
    }

    // Repetir corações a cada 1s
    setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";
        heart.style.backgroundColor = ["#f48fb1", "#f06292", "#ec407a"][Math.floor(Math.random()*3)];
        final.appendChild(heart);
        setTimeout(() => heart.remove(), 7000);
    }, 1000);
}
