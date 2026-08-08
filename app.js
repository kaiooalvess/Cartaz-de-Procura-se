// =========================
// ELEMENTOS
// =========================

const foto = document.querySelector(".foto");
const cartaz = document.querySelector(".cartaz");
const valor = document.getElementById("valor");

// =========================
// CONTADOR DA RECOMPENSA
// =========================

let numeroFinal = 10000;
let numeroAtual = 0;

function contar() {

    const incremento = numeroFinal / 120;

    numeroAtual += incremento;

    if (numeroAtual >= numeroFinal) {
        numeroAtual = numeroFinal;
    }

    valor.textContent =
        "$ " +
        Math.floor(numeroAtual).toLocaleString("pt-BR") +
        ",00";

    if (numeroAtual < numeroFinal) {
        requestAnimationFrame(contar);
    }
}

contar();


// =========================
// GOTA + RIPPLE
// =========================

foto.addEventListener("click", function (e) {

    const rect = this.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Ripple

    const ripple = document.createElement("span");

    ripple.className = "ripple";

    ripple.style.left = x + "px";
    ripple.style.top = y + "px";

    this.appendChild(ripple);

    // Partículas

    for (let i = 0; i < 12; i++) {

        const p = document.createElement("span");

        p.className = "particula";

        p.style.left = x + "px";
        p.style.top = y + "px";

        const angulo = Math.random() * 360;
        const distancia = 30 + Math.random() * 50;

        p.style.setProperty("--x", Math.cos(angulo) * distancia + "px");
        p.style.setProperty("--y", Math.sin(angulo) * distancia + "px");

        this.appendChild(p);

        setTimeout(() => {

            p.remove();

        }, 700);

    }

    // Flash

    const flash = document.createElement("div");

    flash.className = "flash";

    this.appendChild(flash);

    setTimeout(() => {

        flash.remove();

    }, 250);

    setTimeout(() => {

        ripple.remove();

    }, 900);

});


// =========================
// EFEITO 3D
// =========================

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 45;

    const y = (window.innerHeight / 2 - e.clientY) / 45;

    cartaz.style.transform =
        `rotateX(${y}deg) rotateY(${-x}deg)`;

});

document.addEventListener("mouseleave", () => {

    cartaz.style.transform = "";

});