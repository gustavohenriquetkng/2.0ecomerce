/* ===============================
   CONFIGURAÇÃO WHATSAPP
================================= */

const WHATS_NUMBER = "5533999516082"; // 👉 TROQUE PELO SEU NÚMERO


/* ===============================
   BANCO DE DADOS DE EPIs
================================= */

const epis = [
    {
        id: 1,
        nome: "Capacete de Segurança",
        descricao: "Proteção contra impactos na cabeça",
        categoria: "Proteção da Cabeça",
        risco: "Impacto",
        norma: "NR6",
        preco: 249,
        imagem: "https://images.unsplash.com/photo-1567954970774-58d6aa6c50dc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2FwYWNldGUlMjBkZSUyMFNlZ3VyYW4lQzMlQTdhfGVufDB8fDB8fHww",
        estoque: 50,
        detalhes: "Capacete de segurança em polietileno de alta densidade, resistente a impactos. Atende à NR6 e normas internacionais.CA: 29792",
        uso: "Deve ser utilizado em todos os ambientes de risco de queda de objetos."
    },
    {
        id: 2,
        nome: "Óculos de Proteção",
        descricao: "Proteção ocular contra partículas",
        categoria: "Proteção Visual",
        risco: "Partículas",
        norma: "NR6",
        preco: 120,
        imagem: "https://media.istockphoto.com/id/483378646/pt/foto/%C3%B3culos-de-seguran%C3%A7a-isolado-a-branco.webp?a=1&b=1&s=612x612&w=0&k=20&c=H5l4N5v0ws9unQhkphr9ohAAA_mZTMhMnSovfwOWlwU=",
        estoque: 100,
        detalhes: "Óculos de proteção com lentes policarbonato, resistentes a impactos. Proteção contra partículas e radiação.CA: 43789",
        uso: "Usar em atividades que envolvam risco de partículas nos olhos."
    },
    {
        id: 3,
        nome: "Protetor Auricular Plug",
        descricao: "Redução de ruído ocupacional",
        categoria: "Proteção Auditiva",
        risco: "Ruído",
        norma: "NR15",
        preco: 30,
        imagem: "https://media.istockphoto.com/id/627227504/pt/foto/ear-plugs-isolated-on-white-background-orange-ear-plugs-isolated.webp?a=1&b=1&s=612x612&w=0&k=20&c=dloKhetuw31XZz-Zx9MgzSuJztTwYN8tyDfFyO49Hdw= ",
        estoque: 80,
        detalhes: "Protetor auricular com redução de 25dB. Confortável para uso prolongado.CA: 12186",
        uso: "Usar em ambientes com ruído acima de 85dB."
    },
    {
        id: 4,
        nome: "Máscara Respiratória",
        descricao: "Proteção contra partículas e gases",
        categoria: "Proteção Respiratória",
        risco: "Inalação",
        norma: "NR9",
        preco: 50.00,
        imagem: "https://media.istockphoto.com/id/1210215333/pt/foto/protection-factor-for-n95-covid-19-corona-virus-filtering-face-mask.webp?a=1&b=1&s=612x612&w=0&k=20&c=94v_yIsF7BDFwZteUSvZ--ccczddkzeEjvei7W_ViR0=",
        estoque: 200,
        detalhes: "Máscara respiratória N95 com filtro de 5 camadas. Eficácia de 95% contra partículas.CA: 4115",
        uso: "Usar em ambientes com poeira, névoa ou gases tóxicos."
    },
    {
        id: 6,
        nome: "Bota de Segurança",
        descricao: "Proteção dos pés contra impactos",
        categoria: "Proteção dos Pés",
        risco: "Impacto",
        norma: "NR6",
        preco: 180,
        imagem: "https://media.istockphoto.com/id/466843741/pt/foto/botas-de-seguran%C3%A7a-isolado-a-branco.webp?a=1&b=1&s=612x612&w=0&k=20&c=I6cSoKU4TlwDuj3qUG45_NzXsvN8NeQYlxPFoc9Pkbg=",
        estoque: 60,
        detalhes: "Bota de segurança com bico de aço e solado antiderrapante. Resistência a impactos até 200J.CA: 42165",
        uso: "Usar em ambientes com risco de queda de objetos nos pés."
    },
    {
        id: 7,
        nome: "Cinto paraquedista",
        descricao: "Proteção contra quedas em altura",
        categoria: "Proteção contra Quedas",
        risco: "Queda",
        norma: "NR35",
        preco: 350,
        imagem: "https://media.istockphoto.com/id/977302930/pt/foto/construction-worker-use-safety-harness-and-safety-line-working-on-a-new-construction-site.webp?a=1&b=1&s=612x612&w=0&k=20&c=re2hE2epe9K-06DSztQbstTNErd8EOTRNGKmmN72ZhE=",
        estoque: 40,
        detalhes: "Cinturão de segurança com corda de 2 metros. Capacidade de suporte até 150kg.CA: 37126",
        uso: "Usar obrigatoriamente em trabalhos em altura acima de 2 metros."
    },
    {
        id: 8,
        nome: "Colete Refletor",
        descricao: "Visibilidade em ambientes de risco",
        categoria: "Proteção Corporal",
        risco: "Visibilidade",
        norma: "NR6",
        preco: 45,
        imagem: "https://media.istockphoto.com/id/1139576179/pt/foto/photos-reflective-vest.webp?a=1&b=1&s=612x612&w=0&k=20&c=tUX7bOyisydU2I0ip5oE_xqRGRwgs7OFqWGZNOGxp-o=",
        estoque: 120,
        detalhes: "Colete refletor com fitas refletivas de alta visibilidade. Cores fluorescentes.CA: 39543",
        uso: "Usar em ambientes com baixa visibilidade ou próximo a tráfego."
    },
    {
        id: 9,
        nome: "Luvas de Latex",
        descricao: "Proteção das mãos contra agentes biológicos",
        categoria: "Proteção das Mãos",
        risco: "Agentes Biológicos",
        norma: "NR6",
        preco: 25,
        imagem: "https://media.istockphoto.com/id/1215673535/pt/foto/an-asian-chinese-female-wearing-her-latex-surgical-gloves-at-home-before-the-cleaning-process.webp?a=1&b=1&s=612x612&w=0&k=20&c=5kaHyOr16q19WRxIaQuv_tYD5roBFEjn9WsraJ3Swig=",
        estoque: 150,
        detalhes: "Luvas de látex descartáveis, resistentes a perfurações. Confortáveis e anatômicas.CA: 15352",
        uso: "Usar ao manipular materiais biológicos ou contaminados."  
    },
    {
        id: 10,
        nome: "Arnês de Segurança",
        descricao: "Proteção total contra quedas",
        categoria: "Proteção contra Quedas",
        risco: "Queda",
        norma: "NR35",
        preco: 420,
        imagem: "https://media.istockphoto.com/id/1440872328/pt/foto/3d-rendering-realistic-construction-safety-harness.webp?a=1&b=1&s=612x612&w=0&k=20&c=Z-xidcH22Yjb-mP_b73Lo0lXXnDARZOHsySEPJsGK7I=",
        estoque: 35,
        detalhes: "Arnês de segurança com 5 pontos de fixação. Distribuição equilibrada de peso.CA: 35589",
        uso: "Usar em trabalhos em altura com risco de queda total."
    },
    {
        id: 11,
        nome: "Luva de Vaqueta",
        descricao: "Proteção das mãos contra abrasão",
        categoria: "Proteção das Mãos",
        risco: "Abrasão",
        norma: "NR6",
        preco: 65,
        imagem: "https://media.istockphoto.com/id/1197524229/pt/foto/pair-of-warm-leather-protection-gloves-on-the-background-of-a-round-bulb-on-the-table.webp?a=1&b=1&s=612x612&w=0&k=20&c=VoCFOeMuVeO4eY6OgC1qR6jCItbrmatrYBK-AT3IP5c=",
        estoque: 75,
        detalhes: "Luva de vaqueta com reforço na palma e dedos. Confortável e resistente.CA: 25387",
        uso: "Usar ao manipular materiais abrasivos ou pesados."
    },
    {
        id: 12,
        nome: "Perneira de Raspa",
        descricao: "Proteção das pernas contra cortes",
        categoria: "Proteção das Pernas",
        risco: "Cortes",
        norma: "NR6",
        preco: 85,
        imagem: "https://media.istockphoto.com/id/1385629867/pt/foto/hiker-wears-gaiters-over-trekking-boots-to-protect-against-water-insects-and-cold-clothing-and.webp?a=1&b=1&s=612x612&w=0&k=20&c=e1EwxFuSbRKLt6v0roIjXBKfH5zmYsSuH7Hr5mMggBc=",
        estoque: 55,
        detalhes: "Perneira de raspa com ajuste em velcro. Proteção eficaz contra cortes.CA: 13990",
        uso: "Usar em atividades com risco de cortes nas pernas."
    },
    {
        id: 13,
        nome: "Macacão quimíco",
        descricao: "Proteção corporal contra produtos químicos",
        categoria: "Proteção Corporal",
        risco: "Produtos Químicos",
        norma: "NR6",
        preco: 290,
        imagem: "https://media.istockphoto.com/id/2221343182/pt/foto/scientist-in-ppe-mask-and-goggles-doing-research-and-working-with-microscope-in-laboratory.webp?a=1&b=1&s=612x612&w=0&k=20&c=OrXU4xsfUbD9_sq6jSn8gaK4XLFZ-_kgxWTTafVIga0=",
        estoque: 30,
        detalhes: "Macacão químico em polietileno de alta densidade. Proteção total contra produtos químicos.CA: 35752",
        uso: "Usar em atividades com risco de exposição a produtos químicos perigosos."
    },
    {
        id: 14,
        nome: "Luva Nitrilica",
        descricao: "Proteção das mãos contra produtos químicos",
        categoria: "Proteção das Mãos",
        risco: "Produtos Químicos",
        norma: "NR6",
        preco: 40,
        imagem: "https://media.istockphoto.com/id/499084521/pt/foto/luva-de-borracha.webp?a=1&b=1&s=612x612&w=0&k=20&c=JNLSmMU8rnSvn4nDg0JbtuzD3N_suLnfV9IMzyetdpI=",
        estoque: 180,
        detalhes: "Luva nitrílica com alta resistência a produtos químicos. Confortável e flexível.CA: 36755",
        uso: "Usar ao manipular produtos químicos ou substâncias tóxicas."
    }
];


/* ===============================
   NORMAS REGULAMENTADORAS
================================= */

const normas = [
    {
        codigo: "NR6",
        titulo: "Equipamento de Proteção Individual",
        conceito: "Estabelece os requisitos para o uso obrigatório de EPIs em ambientes de trabalho.",
        aplicacao: "Aplicável a todas as empresas que possuem trabalhadores expostos a riscos ocupacionais.",
        relacao: "Norma fundamental que regulamenta todos os EPIs apresentados nesta plataforma."
    },
    {
        codigo: "NR9",
        titulo: "Avaliação e Controle de Riscos Ambientais",
        conceito: "Estabelece procedimentos para identificar, avaliar e controlar riscos ambientais.",
        aplicacao: "Obrigatória para empresas com riscos ambientais (químicos, físicos, biológicos).",
        relacao: "Determina a necessidade de EPIs respiratórios em ambientes com contaminação."
    },
    {
        codigo: "NR15",
        titulo: "Atividades e Operações Insalubres",
        conceito: "Define atividades insalubres e estabelece limites de exposição.",
        aplicacao: "Aplicável a atividades com exposição a ruído, calor, radiação e outros agentes.",
        relacao: "Justifica o uso de protetores auriculares e outros EPIs em ambientes insalubres."
    },
    {
        codigo: "NR35",
        titulo: "Trabalho em Altura",
        conceito: "Estabelece requisitos para segurança em trabalhos em altura acima de 2 metros.",
        aplicacao: "Obrigatória para todas as atividades em altura.",
        relacao: "Exige o uso de cinturões e arneses de segurança em trabalhos em altura."
    }
];


/* ===============================
   CATEGORIAS
================================= */

let categorias = [
    "Proteção da Cabeça",
    "Proteção Visual",
    "Proteção Auditiva",
    "Proteção Respiratória",
    "Proteção dos Pés",
    "Proteção contra Quedas",
    "Proteção Corporal",
    "Proteção das Mãos",
    "Proteção das Pernas"
];


/* ===============================
   PERSISTÊNCIA EM BANCO DE DADOS (localStorage)
================================= */

// Canal de comunicação entre abas (mais confiável que apenas "storage")
const __bc = (typeof BroadcastChannel !== 'undefined') ? new BroadcastChannel('epichannel') : null;
if (__bc) {
    __bc.onmessage = (msg) => {
        // qualquer mensagem indica que os dados mudaram em outra aba
        sincronizarDados();
    };
}

function salvarNoBanco() {
    try {
        const episJson = JSON.stringify(epis);
        localStorage.setItem("epis", episJson);
        console.log("✅ EPIs salvos no localStorage:", epis.length, "EPIs");
        
        if (__bc) {
            __bc.postMessage({ type: 'epis-updated', count: epis.length });
            console.log("📡 Mensagem enviada via BroadcastChannel");
        }
        
        window.dispatchEvent(new Event('epis-alterado'));
        console.log("📡 Evento 'epis-alterado' disparado");
    } catch (erro) {
        console.error("❌ Erro ao salvar EPIs no localStorage:", erro);
    }
}

function carregarDoNoBanco() {
    const dados = localStorage.getItem("epis");
    if (dados) {
        try {
            const episSalvos = JSON.parse(dados);
            epis.length = 0;
            epis.push(...episSalvos);
        } catch (e) {
            console.error('Erro ao parsear epis do localStorage', e);
        }
    }
}

/* ===============================
   FUNÇÕES CRUD DE EPIs
================================= */

function criarEpi(dadosEpi) {
    try {
        // Gera novo ID
        const novoId = epis.length > 0 ? Math.max(...epis.map(e => e.id)) + 1 : 1;
        
        const novoEpi = {
            id: novoId,
            nome: dadosEpi.nome,
            descricao: dadosEpi.descricao,
            categoria: dadosEpi.categoria,
            risco: dadosEpi.risco,
            norma: dadosEpi.norma,
            preco: parseFloat(dadosEpi.preco),
            imagem: dadosEpi.imagem,
            estoque: parseInt(dadosEpi.estoque),
            detalhes: dadosEpi.detalhes || "Detalhes técnicos padrão",
            uso: dadosEpi.uso || "Instruções de uso padrão"
        };
        
        epis.push(novoEpi);
        console.log("EPI criado na memória:", novoEpi);
        console.log("Total de EPIs agora:", epis.length);
        
        salvarNoBanco();
        renderizarEpis();
        renderizarCategorias();
        
        return novoEpi;
    } catch (erro) {
        console.error("Erro ao criar EPI:", erro);
        throw erro;
    }
}

function atualizarEpi(epiId, dadosEpi) {
    try {
        const index = epis.findIndex(e => e.id === epiId);
        if (index === -1) {
            console.error("EPI não encontrado com ID:", epiId);
            return false;
        }
        
        epis[index] = {
            ...epis[index],
            nome: dadosEpi.nome,
            descricao: dadosEpi.descricao,
            categoria: dadosEpi.categoria,
            risco: dadosEpi.risco,
            norma: dadosEpi.norma,
            preco: parseFloat(dadosEpi.preco),
            imagem: dadosEpi.imagem,
            estoque: parseInt(dadosEpi.estoque),
            detalhes: dadosEpi.detalhes || epis[index].detalhes,
            uso: dadosEpi.uso || epis[index].uso
        };
        
        console.log("EPI atualizado:", epiId, epis[index]);
        
        salvarNoBanco();
        renderizarEpis();
        renderizarCategorias();
        
        return true;
    } catch (erro) {
        console.error("Erro ao atualizar EPI:", erro);
        throw erro;
    }
}

function obterEpi(epiId) {
    return epis.find(e => e.id === epiId);
}

function listarEpis() {
    return epis;
}

function deletarEpi(epiId) {
    try {
        const index = epis.findIndex(e => e.id === epiId);
        if (index === -1) {
            console.error("EPI não encontrado para deletar:", epiId);
            return false;
        }
        
        const epiDeletado = epis[index];
        epis.splice(index, 1);
        
        console.log("EPI deletado:", epiDeletado);
        console.log("Total de EPIs agora:", epis.length);
        
        salvarNoBanco();
        renderizarEpis();
        renderizarCategorias();
        
        return true;
    } catch (erro) {
        console.error("Erro ao deletar EPI:", erro);
        throw erro;
    }
}

function sincronizarDados() {
    carregarDoNoBanco();
    carregarCategoriasDoNoBanco();
    carregarNormasDoNoBanco();
    renderizarEpis();
    renderizarCategorias();
    renderizarNormas();
}

function salvarCategoriasNoBanco() {
    localStorage.setItem("categorias", JSON.stringify(categorias));
}


/* ===============================
   CARROSSEL (mover do index.html)
   Troca automática a cada 6s, controles prev/next, pause on hover e swipe
================================= */
document.addEventListener('DOMContentLoaded', function(){
    const carrossel = document.querySelector('.carrossel');
    if (!carrossel) return;

    const slidesContainer = carrossel.querySelector('.slides');
    const slides = Array.from(slidesContainer.children);
    const prevBtn = carrossel.querySelector('.prev');
    const nextBtn = carrossel.querySelector('.next');
    let current = 0;
    let interval = null;
    const tempo = 6000; // 6 segundos

    function update() {
        slidesContainer.style.transform = `translateX(-${current * 100}%)`;
        slides.forEach((s, i) => s.classList.toggle('active', i === current));
    }

    function next() {
        current = (current + 1) % slides.length;
        update();
    }

    function prev() {
        current = (current - 1 + slides.length) % slides.length;
        update();
    }

    function startAuto() {
        stopAuto();
        interval = setInterval(next, tempo);
    }

    function stopAuto() {
        if (interval) { clearInterval(interval); interval = null; }
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { next(); startAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prev(); startAuto(); });

    carrossel.addEventListener('mouseenter', stopAuto);
    carrossel.addEventListener('mouseleave', startAuto);

    // Toque simples: swipe left/right
    let startX = 0;
    carrossel.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; stopAuto(); });
    carrossel.addEventListener('touchend', (e) => {
        const endX = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientX : 0;
        const diff = endX - startX;
        if (Math.abs(diff) > 40) {
            if (diff < 0) next(); else prev();
        }
        startAuto();
    });

    // Inicializa
    update();
    startAuto();
});

// Rolagem suave para botões do Hero que usam data-scroll
document.addEventListener('click', function(e){
    const btn = e.target.closest('[data-scroll]');
    if (!btn) return;
    const selector = btn.getAttribute('data-scroll');
    if (!selector) return;
    const target = document.querySelector(selector);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});

function carregarCategoriasDoNoBanco() {
    const dados = localStorage.getItem("categorias");
    if (dados) {
        try {
            const catsSalvas = JSON.parse(dados);
            categorias.length = 0;
            categorias.push(...catsSalvas);
        } catch (e) {
            console.error('Erro ao parsear categorias do localStorage', e);
        }
    }
}

function salvarNormasNoBanco() {
    localStorage.setItem("normas", JSON.stringify(normas));
}

function carregarNormasDoNoBanco() {
    const dados = localStorage.getItem("normas");
    if (dados) {
        try {
            const normasSalvas = JSON.parse(dados);
            normas.length = 0;
            normas.push(...normasSalvas);
        } catch (e) {
            console.error('Erro ao parsear normas do localStorage', e);
        }
    }
}


/* ===============================
   CARRINHO DE COMPRAS
================================= */

let carrinho = [];

function carregarCarrinho() {
    const stored = localStorage.getItem("carrinho");
    carrinho = stored ? JSON.parse(stored) : [];
    atualizarContadorCarrinho();
}

function salvarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    atualizarContadorCarrinho();
}

function adicionarAoCarrinho(epiId) {
    const epi = epis.find(p => p.id === epiId);
    if (!epi) return;

    const itemNoCarrinho = carrinho.find(item => item.id === epiId);
    const precoComDesconto = (epi.preco || 0) * 0.5;

    if (itemNoCarrinho) {
        itemNoCarrinho.quantidade++;
    } else {
        carrinho.push({
            ...epi,
            preco: precoComDesconto,
            quantidade: 1
        });
    }

    salvarCarrinho();
    mostrarNotificacao(`${epi.nome} adicionado ao carrinho!`);
}

function removerDoCarrinho(epiId) {
    carrinho = carrinho.filter(item => item.id !== epiId);
    salvarCarrinho();
}

function atualizarQuantidade(epiId, quantidade) {
    const item = carrinho.find(i => i.id === epiId);
    if (item) {
        item.quantidade = parseInt(quantidade);
        if (item.quantidade <= 0) {
            removerDoCarrinho(epiId);
        } else {
            salvarCarrinho();
        }
    }
}

function atualizarContadorCarrinho() {
    const contador = document.getElementById("cart-count");
    if (contador) {
        const total = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
        contador.textContent = total;
    }
}

function calcularTotalCarrinho() {
    return carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
}

function irParaCarrinho() {
    // Detectar se estamos na raiz ou em uma subpasta
    const path = window.location.pathname;
    if (path.includes('/pages/')) {
        window.location.href = "carrinho.html";
    } else {
        window.location.href = "pages/carrinho.html";
    }
}


/* ===============================
   FORMATAÇÃO
================================= */

function formatarPreco(preco) {
    return preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarNotificacao(mensagem) {
    const notif = document.createElement("div");
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--verde-principal);
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notif.textContent = mensagem;
    document.body.appendChild(notif);

    setTimeout(() => {
        notif.style.animation = "slideOut 0.3s ease";
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}


/* ===============================
   CRIAR CARD DE EPI
================================= */

function criarCardEpi(epi) {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const precoOriginal = epi.preco || 0;
    const precoDesconto = precoOriginal * 0.5;

    card.innerHTML = `
        <div style="position: relative;">
            <img src="${epi.imagem}" class="product-image" alt="${epi.nome}">
            <span style="position: absolute; top: 10px; right: 10px; background: #e74c3c; color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold; font-size: 0.8rem;">50% OFF</span>
        </div>
        <span class="product-category">${epi.categoria}</span>
        <h3 class="product-title">${epi.nome}</h3>
        <p class="product-description">${epi.descricao}</p>
        <div class="product-risk">⚠️ Risco: ${epi.risco}</div>
        
        <div class="product-price-container" style="margin: 15px 0; display: flex; flex-direction: column; align-items: center;">
            <span class="price-original" style="text-decoration: line-through; color: #e74c3c; font-size: 0.9rem;">
                ${formatarPreco(precoOriginal)}
            </span>
            <span class="price-discount" style="color: #27ae60; font-size: 1.4rem; font-weight: bold;">
                ${formatarPreco(precoDesconto)}
            </span>
        </div>

        <div class="product-buttons">
            <button class="btn-details" onclick="abrirDetalhesEpi(${epi.id})">Ver Detalhes</button>
            <button class="btn-cart" onclick="adicionarAoCarrinho(${epi.id})">Carrinho</button>
            <button class="btn-whatsapp" onclick="enviarWhatsApp(${epi.id})">WhatsApp</button>
        </div>
    `;

    return card;
}


/* ===============================
   RENDERIZAR EPIs
================================= */

function renderizarEpis(lista = epis) {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    grid.innerHTML = "";
    lista.forEach(epi => {
        grid.appendChild(criarCardEpi(epi));
    });
}


/* ===============================
   FILTRO POR CATEGORIA
================================= */

function filtrarPorCategoria(categoria) {
    if (categoria === "Todos") {
        renderizarEpis(epis);
    } else {
        const filtrados = epis.filter(epi => epi.categoria === categoria);
        renderizarEpis(filtrados);
    }

    // Atualizar botões ativos
    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    
    if (event && event.target) {
        event.target.classList.add("active");
    }
}


/* ===============================
   BUSCA DE EPIs
================================= */

function buscarEpis() {
    const input = document.querySelector(".search-input");
    if (!input) return;
    const termo = input.value.toLowerCase();

    if (termo === "") {
        renderizarEpis(epis);
        return;
    }

    const filtrados = epis.filter(epi =>
        epi.nome.toLowerCase().includes(termo) ||
        epi.descricao.toLowerCase().includes(termo) ||
        epi.categoria.toLowerCase().includes(termo)
    );

    renderizarEpis(filtrados);
}


/* ===============================
   MODAL DE DETALHES
================================= */

function abrirDetalhesEpi(epiId) {
    const epi = epis.find(p => p.id === epiId);
    if (!epi) return;

    const modal = document.getElementById("epi-modal");
    if (!modal) return;

    const precoOriginal = epi.preco || 0;
    const precoDesconto = precoOriginal * 0.5;

    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close" onclick="fecharModal()">&times;</span>
            <div style="position: relative;">
                <img src="${epi.imagem}" class="modal-image" alt="${epi.nome}">
                <span style="position: absolute; top: 20px; right: 20px; background: #e74c3c; color: white; padding: 8px 15px; border-radius: 5px; font-weight: bold; font-size: 1rem;">OFERTA: 50% OFF</span>
            </div>
            <h2 class="modal-title">${epi.nome}</h2>

            <div class="modal-section">
                <div class="modal-section-title">Preço Promocional</div>
                <div class="modal-section-content" style="display: flex; align-items: center; gap: 15px;">
                    <span style="text-decoration: line-through; color: #e74c3c; font-size: 1.1rem;">
                        ${formatarPreco(precoOriginal)}
                    </span>
                    <span style="color: #27ae60; font-size: 1.8rem; font-weight: bold;">
                        ${formatarPreco(precoDesconto)}
                    </span>
                </div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">Descrição</div>
                <div class="modal-section-content">${epi.descricao}</div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">Detalhes Técnicos</div>
                <div class="modal-section-content">${epi.detalhes}</div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">Categoria</div>
                <div class="modal-section-content">${epi.categoria}</div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">Tipo de Risco Protegido</div>
                <div class="modal-section-content">${epi.risco}</div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">Norma Regulamentadora</div>
                <div class="modal-section-content">${epi.norma}</div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">Forma Correta de Utilização</div>
                <div class="modal-section-content">${epi.uso}</div>
            </div>

            <div class="modal-section">
                <div class="modal-section-title">Estoque Disponível</div>
                <div class="modal-section-content">${epi.estoque} unidades</div>
            </div>

            <div class="product-buttons" style="margin-top: 20px;">
                <button class="btn-cart" onclick="adicionarAoCarrinho(${epi.id}); fecharModal();">Adicionar ao Carrinho</button>
                <button class="btn-whatsapp" onclick="enviarWhatsApp(${epi.id})">Consultar WhatsApp</button>
            </div>
        </div>
    `;

    modal.classList.add("active");
}

function fecharModal() {
    const modal = document.getElementById("epi-modal");
    if (modal) {
        modal.classList.remove("active");
    }
}


/* ===============================
   WHATSAPP
================================= */

function enviarWhatsApp(epiId) {
    const epi = epis.find(p => p.id === epiId);
    if (!epi) return;

    const precoComDesconto = (epi.preco || 0) * 0.5;

    const mensagem = `
Olá! 👋

Tenho interesse neste EPI em oferta (50% OFF):

🛡️ Equipamento: ${epi.nome}
📋 Categoria: ${epi.categoria}
💰 Preço Promocional: ${formatarPreco(precoComDesconto)}
📄 Norma: ${epi.norma}

Gostaria de mais informações e orientação técnica.
    `;

    const url = `https://wa.me/${WHATS_NUMBER}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}


/* ===============================
   RENDERIZAR CATEGORIAS (FILTRO)
================================= */

function renderizarCategorias() {
    const container = document.getElementById("category-filter");
    if (!container) return;

    // Extrair categorias únicas dos EPIs
    const cats = [...new Set(epis.map(epi => epi.categoria))];

    container.innerHTML = '<button class="category-btn active" onclick="filtrarPorCategoria(\'Todos\')">Todos</button>';

    cats.forEach(cat => {
        const btn = document.createElement("button");
        btn.classList.add("category-btn");
        btn.textContent = cat;
        btn.onclick = () => filtrarPorCategoria(cat);
        container.appendChild(btn);
    });
}


/* ===============================
   RENDERIZAR NORMAS
================================= */

function renderizarNormas() {
    const container = document.getElementById("normas-grid");
    if (!container) return;

    container.innerHTML = "";

    normas.forEach(norma => {
        const card = document.createElement("div");
        card.classList.add("norma-card");
        card.innerHTML = `
            <h3 class="norma-title">${norma.codigo} - ${norma.titulo}</h3>
            <p class="norma-content"><strong>Conceito:</strong> ${norma.conceito}</p>
            <p class="norma-content"><strong>Aplicação:</strong> ${norma.aplicacao}</p>
            <p class="norma-content"><strong>Relação com EPIs:</strong> ${norma.relacao}</p>
        `;
        container.appendChild(card);
    });
}


/* ===============================
   MENU SIDEBAR
================================= */

function configurarSidebar() {
    const menuIcon = document.getElementById("menu-icon");
    const sidebar = document.getElementById("sidebar");

    if (menuIcon && sidebar) {
        menuIcon.addEventListener("click", () => {
            sidebar.classList.toggle("active");
        });

        sidebar.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                sidebar.classList.remove("active");
            });
        });
    }
}


/* ===============================
   BUSCA
================================= */

function configurarBusca() {
    const searchInput = document.querySelector(".search-input");
    const searchBtn = document.querySelector(".search-btn");

    if (searchInput) {
        searchInput.addEventListener("input", buscarEpis);
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", buscarEpis);
    }
}


/* ===============================
   SINCRONIZAÇÃO DE DADOS EM TEMPO REAL
================================= */

window.addEventListener("storage", (event) => {
    if (event.key === "epis" || event.key === "categorias" || event.key === "normas") {
        sincronizarDados();
    }
});

window.addEventListener("focus", () => {
    sincronizarDados();
});

window.addEventListener("pageshow", () => {
    sincronizarDados();
});


/* ===============================
   INICIALIZAÇÃO
================================= */

let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function mostrarSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

document.addEventListener("DOMContentLoaded", () => {
    carregarDoNoBanco();
    carregarCategoriasDoNoBanco();
    carregarNormasDoNoBanco();
    carregarCarrinho();
    renderizarEpis();
    renderizarCategorias();
    renderizarNormas();
    configurarSidebar();
    configurarBusca();

    const modal = document.getElementById("epi-modal");
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                fecharModal();
            }
        });
    }

    // Carrossel (Banner)
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            slideIndex = (slideIndex + 1) % slides.length;
            mostrarSlide(slideIndex);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            slideIndex = (slideIndex - 1 + slides.length) % slides.length;
            mostrarSlide(slideIndex);
        });
        
    }

    // Animação Smooth
    const elementos = document.querySelectorAll(".smooth");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    elementos.forEach(el => observer.observe(el));
});
