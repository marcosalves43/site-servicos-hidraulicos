// Informe o WhatsApp comercial do André com DDD (ex.: 34999998888 ou 5534999998888).
// Não coloque um número fictício: o formulário envia dados do cliente para este destino.
const WHATSAPP_NUMERO = "5534999917958";

function obterNumeroWhatsApp() {
    const numero = WHATSAPP_NUMERO.replace(/\D/g, "");
    if (/^55\d{10,11}$/.test(numero)) return numero;
    if (/^\d{10,11}$/.test(numero)) return "55" + numero;
    return "";
}

const numeroWhatsApp = obterNumeroWhatsApp();
document.querySelectorAll("[data-whatsapp-link]").forEach(function (link) {
    if (numeroWhatsApp) {
        link.href = "https://wa.me/" + numeroWhatsApp;
        link.removeAttribute("aria-disabled");
        link.removeAttribute("title");
    } else {
        link.href = "#contato";
        link.setAttribute("aria-disabled", "true");
        link.title = "Configure o número comercial do WhatsApp para ativar este link.";
    }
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
    
    document.addEventListener("click", function (e) {
        if (lista.classList.contains("open") && !nav.contains(e.target) && !botao.contains(e.target)) fechar();
    });
    const consultaDesktop = window.matchMedia("(min-width: 768px)");
    if (consultaDesktop.addEventListener) {
        consultaDesktop.addEventListener("change", fechar);
    } else {
        // Compatibilidade com versões antigas do Safari.
        consultaDesktop.addListener(fechar);
    }
})();



(function () {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let formulario_validacao = true;

        const status = document.getElementById("whatsappStatus");
        status.textContent = "";

        if (!numeroWhatsApp) {
            status.textContent = "O contato pelo WhatsApp ainda não está configurado. Informe o número comercial com DDD.";
            return;
        }

        const nome = form.nome.value.trim();
        const telefone = form.telefone.value.replace(/\D/g, "");
        const servico = form.servico.options[form.servico.selectedIndex].text.trim();
        const problema = form.problema.value.trim();
        //validacoes
        const mostrar_erro_nome = document.querySelector("p#erroNome")
        const mostrar_erro_telefone = document.querySelector("p#erroTelefone")
        mostrar_erro_nome.textContent = ""
        document.querySelector("input#nome").style.border = ""
        mostrar_erro_telefone.textContent = ""
        document.querySelector("input#telefone").style.border = ""

        if (nome.length == 0){
            mostrar_erro_nome.innerText = "Confira seu nome e tente novamente!"
            mostrar_erro_nome.style.color = "red"
            document.querySelector("input#nome").style.border = "1px solid red"
            formulario_validacao = false
        }
       
        if (!/^\d{10,11}$/.test(telefone)){
            mostrar_erro_telefone.innerText = "Confira seu telefone e tente novamente!"
            mostrar_erro_telefone.style.color = "red"
            document.querySelector("input#telefone").style.border = "1px solid red"
            formulario_validacao = false
        }
        if (!formulario_validacao){
            return;
        }
        //fimvalidacoes

        let mensagem =
            "Olá, André! Meu nome é " + nome + " e gostaria de pedir um orçamento.\n\n" +
            "*Telefone:* " + telefone + "\n" +
            "*Serviço:* " + servico;

        if (problema) {
            mensagem += "\n*Detalhes:* " + problema;
        }

        mensagem += "\n\nVou enviar fotos e vídeos em seguida para facilitar a análise.";

        const url = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(mensagem);
        // Navegação na mesma aba evita bloqueio de pop-up e mantém o link pré-preenchido.
        window.location.assign(url);
    });
})();


(function () {
    const links = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
    const secoes = new Map();
    links.forEach(function (link) {
        const secao = document.querySelector(link.getAttribute("href"));
        if (secao) secoes.set(secao, link);
    });
    if (!secoes.size || !("IntersectionObserver" in window)) return;


    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) return;
            links.forEach(function (l) {
                l.classList.remove("ativo");
                l.removeAttribute("aria-current");
            });
            const atual = secoes.get(entrada.target);
            atual.classList.add("ativo");
            atual.setAttribute("aria-current", "true");
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    secoes.forEach(function (_, secao) { observador.observe(secao); });
})();



document.querySelectorAll(".carrossel").forEach(function (painel) {
    const trilho = painel.querySelector(".trilho");
    const controles = painel.querySelector(".controles");
    const setas = Array.from(painel.querySelectorAll("[data-passo]"));
    const [anterior, proximo] = setas;
    const numero = controles.querySelector("b");
    const caixaPontos = controles.querySelector(".pontos");
    const legenda = controles.querySelector(".legenda");
    const itens = Array.from(trilho.children);
    const ultimo = itens.length - 1;
    const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    const indice = () => trilho.clientWidth ? Math.round(trilho.scrollLeft / trilho.clientWidth) : 0;

    const pontos = itens.map(function (item, i) {
        const ponto = document.createElement("button");
        ponto.type = "button";
        ponto.className = "ponto";
        ponto.setAttribute("aria-label", "Ir para a foto " + (i + 1));
        ponto.addEventListener("click", function () { ir(i); });
        caixaPontos.appendChild(ponto);
        return ponto;
    });

    function atualizar() {
        const atual = Math.min(Math.max(indice(), 0), ultimo);
        numero.textContent = atual + 1;
        anterior.disabled = atual === 0;
        proximo.disabled = atual === ultimo;
        legenda.textContent = itens[atual].alt || "";
        pontos.forEach(function (ponto, i) {
            ponto.setAttribute("aria-current", String(i === atual));
        });
    }

    function ir(i) {
        const destino = Math.min(Math.max(i, 0), ultimo);
        trilho.scrollTo({
            left: destino * trilho.clientWidth,
            behavior: reduzirMovimento.matches ? "auto" : "smooth"
        });
    }

    setas.forEach(function (botao) {
        botao.hidden = false;
        botao.addEventListener("click", function () {
            ir(indice() + Number(botao.dataset.passo));
        });
    });

    trilho.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { e.preventDefault(); ir(indice() - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); ir(indice() + 1); }
    });
    trilho.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    controles.hidden = false;
    atualizar();
});


(function () {
    const faq = document.getElementById("faq");
    const titulo = faq && faq.querySelector("h3");
    const topicos = faq ? Array.from(faq.querySelectorAll(".topico")) : [];
    if (!titulo || !topicos.length) return;

    const abas = document.createElement("div");
    abas.className = "abas";
    abas.setAttribute("role", "tablist");
    abas.setAttribute("aria-label", "Assuntos das perguntas frequentes");

    function selecionar(i, focar) {
        topicos.forEach(function (topico, j) {
            topico.hidden = j !== i;
            botoes[j].setAttribute("aria-selected", String(j === i));
            botoes[j].tabIndex = j === i ? 0 : -1;
        });
        if (focar) botoes[i].focus();
    }

    const botoes = topicos.map(function (topico, i) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "aba";
        botao.id = "aba-faq-" + i;
        botao.setAttribute("role", "tab");
        botao.setAttribute("aria-controls", "painel-faq-" + i);
        botao.textContent = topico.querySelector("h4").textContent.trim();

        botao.addEventListener("click", function () { selecionar(i); });
        botao.addEventListener("keydown", function (e) {
            const total = topicos.length;
            if (e.key === "ArrowRight") { e.preventDefault(); selecionar((i + 1) % total, true); }
            if (e.key === "ArrowLeft") { e.preventDefault(); selecionar((i - 1 + total) % total, true); }
            if (e.key === "Home") { e.preventDefault(); selecionar(0, true); }
            if (e.key === "End") { e.preventDefault(); selecionar(total - 1, true); }
        });
        abas.appendChild(botao);

        topico.id = "painel-faq-" + i;
        topico.setAttribute("role", "tabpanel");
        topico.setAttribute("aria-labelledby", botao.id);


        topico.querySelectorAll("details").forEach(function (item) {
            item.addEventListener("toggle", function () {
                if (!item.open) return;
                topico.querySelectorAll("details[open]").forEach(function (outro) {
                    if (outro !== item) outro.open = false;
                });
            });
        });
        return botao;
    });

    titulo.insertAdjacentElement("afterend", abas);
    faq.classList.add("com-abas");
    selecionar(0);
})();
