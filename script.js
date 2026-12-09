const items = document.querySelectorAll(".item");
const dots = document.querySelectorAll(".dot");
const numbers = document.querySelector(".numbers");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const list = document.querySelector(".list");

const INTERVALO = 4200;

let current = 0;
let timer = null;

function showSlide(index) {
    // volta ao início/fim quando passa dos limites
    current = (index + items.length) % items.length;

    items.forEach((item) => item.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    items[current].classList.add("active");
    if (dots[current]) dots[current].classList.add("active");

    numbers.textContent = String(current + 1).padStart(2, "0");
}

function startAutoPlay() {
    stopAutoPlay(); // garante que nunca há dois temporizadores
    timer = setInterval(() => showSlide(current + 1), INTERVALO);
}

function stopAutoPlay() {
    clearInterval(timer);
    timer = null;
}

// Setas: mudam de produto e reiniciam os 5 segundos
prevBtn.addEventListener("click", () => {
    showSlide(current - 1);
    startAutoPlay();
});

nextBtn.addEventListener("click", () => {
    showSlide(current + 1);
    startAutoPlay();
});

// Pontos: vão direto ao produto e reiniciam os 5 segundos
dots.forEach((dot, i) => {
    dot.style.cursor = "pointer";
    dot.addEventListener("click", () => {
        showSlide(i);
        startAutoPlay();
    });
});

// Pausa quando o rato está em cima do produto (para ler com calma)
list.addEventListener("mouseenter", stopAutoPlay);
list.addEventListener("mouseleave", startAutoPlay);

// Pausa quando o separador do browser não está visível
document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoPlay();
    else startAutoPlay();
});

showSlide(0);
startAutoPlay();