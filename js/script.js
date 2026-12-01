
const WHATSAPP_NUMERO = "999999999";



document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (link) {
    link.href = "https://wa.me/" + WHATSAPP_NUMERO;
});



(function () {
    const nav = document.querySelector("header nav");
    const lista = nav && nav.querySelector("ul");
    if (!nav || !lista) return;

    lista.id = lista.id || "menu-principal";

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "menu-toggle";
    botao.setAttribute("aria-label", "Abrir menu");
    botao.setAttribute("aria-controls", lista.id);
    botao.setAttribute("aria-expanded", "false");
    botao.innerHTML = "<span></span><span></span><span></span>";

    nav.parentNode.insertBefore(botao, nav);

    function fechar() {
        lista.classList.remove("open");
        botao.setAttribute("aria-expanded", "false");
        botao.setAttribute("aria-label", "Abrir menu");
    }

    botao.addEventListener("click", function () {
        const aberto = lista.classList.toggle("open");
        botao.setAttribute("aria-expanded", String(aberto));
        botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

   
    lista.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", fechar);
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fechar();
    });
    window.matchMedia("(min-width: 768px)").addEventListener("change", fechar);
})();



(function () {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let formulario_validacao = true
<<<<<<< HEAD

=======
>>>>>>> origin/main
        const nome = form.nome.value.trim();
        const telefone = form.telefone.value.trim();
        const servico = form.servico.options[form.servico.selectedIndex].text.trim();
        const problema = form.problema.value.trim();
        //validacoes
        const mostrar_erro_nome = document.querySelector("p#erroNome")
        const mostrar_erro_telefone = document.querySelector("p#erroTelefone")
        mostrar_erro_nome.innerText = null
        document.querySelector("input#nome").style.border = ""
        mostrar_erro_telefone.innerText = null
        document.querySelector("input#telefone").style.border = ""
        
        if (nome.length == 0){  
            mostrar_erro_nome.innerText = "Confira seu nome e tente novamente!"
            mostrar_erro_nome.style.color = "red"
            document.querySelector("input#nome").style.border = "1px solid red"
            formulario_validacao = false
        }
        if (telefone.length != 11 ||!/^\d{11}$/.test(telefone)){
            mostrar_erro_telefone.innerText = "Confira seu telefone e tente novamente!"
            mostrar_erro_telefone.style.color = "red"
            document.querySelector("input#telefone").style.border = "1px solid red"
            formulario_validacao = false
        }
        if (!formulario_validacao){
            return;
        }
        //fimvalidacoes
<<<<<<< HEAD

=======
>>>>>>> origin/main
        let mensagem =
            "Olá, André! Gostaria de pedir um orçamento.\n\n" +
            "*Nome:* " + nome + "\n" +
            "*Telefone:* " + telefone + "\n" +
            "*Serviço:* " + servico;

        if (problema) {
            mensagem += "\n*Detalhes:* " + problema;
        }

        const url = "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(mensagem);
        window.open(url, "_blank", "noopener");
        form.reset();
    });
})();

document.querySelectorAll(".carrossel").forEach(function (painel) {
    const trilho = painel.querySelector(".trilho");
    const controles = painel.querySelector(".controles");
    const [anterior, proximo] = controles.querySelectorAll("button");
    const numero = controles.querySelector("b");
    const ultimo = trilho.children.length - 1;
    const indice = () => Math.round(trilho.scrollLeft / trilho.clientWidth);

    function atualizar() {
        const atual = indice();
        numero.textContent = atual + 1;
        anterior.disabled = atual === 0;
        proximo.disabled = atual === ultimo;
    }

    function mover(passo) {
        trilho.scrollTo({ left: (indice() + passo) * trilho.clientWidth });
    }

    anterior.onclick = () => mover(-1);
    proximo.onclick = () => mover(1);
    trilho.addEventListener("scroll", atualizar);
    window.addEventListener("resize", atualizar);
    controles.hidden = false;
    atualizar();
});