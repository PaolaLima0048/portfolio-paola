// Cole o link do seu repositório entre as aspas.
const linkRepositorio = "https://github.com/PaolaLima0048/portfolio-paola"";

if (linkRepositorio) {
    document.querySelectorAll("[data-repositorio]").forEach(function (link) {
        link.href = linkRepositorio;
        link.removeAttribute("aria-disabled");
    });
}

// Abre e fecha a navegação em telas menores.
const botaoMenu = document.querySelector(".botao-menu");
const menu = document.querySelector("#menu");

function fecharMenu() {
    menu.classList.remove("menu-aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
}

botaoMenu.hidden = false;
botaoMenu.addEventListener("click", function () {
    const menuAberto = menu.classList.toggle("menu-aberto");
    botaoMenu.setAttribute("aria-expanded", String(menuAberto));
});

menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", fecharMenu);
});

document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && menu.classList.contains("menu-aberto")) {
        fecharMenu();
        if (window.getComputedStyle(botaoMenu).display !== "none") {
            botaoMenu.focus();
        }
    }
});
