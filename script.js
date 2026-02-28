document.addEventListener('DOMContentLoaded', () => {
    // Garante que a página sempre comece no topo ao ser recarregada
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Adiciona classe para evitar transição de fundo no carregamento inicial
    document.body.classList.add('no-transition');
    // Remove a classe após um breve período para permitir transições futuras
    setTimeout(() => {
        document.body.classList.remove('no-transition');
    }, 300);

    // --- Configuração das Divisões (Organização por Série) ---
    const divisions = [
        { id: 'A', name: 'Série A', file: 'data.json', data: [] },
        { id: 'B', name: 'Série B', file: 'data-b.json', data: [] },
        { id: 'C', name: 'Série C', file: 'data-c.json', data: [] },
        { id: 'D', name: 'Série D', file: 'data-d.json', data: [] }
    ];

    // Seletores de elementos do DOM
    const cardContainer = document.querySelector('.card-container');
    const buscaInput = document.getElementById('buscaInput');
    const botaoBusca = document.getElementById('botao-busca');
    const header = document.querySelector('header');
    const headerTitle = document.getElementById('main-title');
    const detalheContainer = document.getElementById('detalhe-clube-container');
    const initialContent = document.getElementById('initial-content');
    const botaoVerTodos = document.getElementById('botao-ver-todos');
    const botaoSerieB = document.getElementById('botao-serie-b');
    const botaoSerieC = document.getElementById('botao-serie-c');
    const botaoSerieD = document.getElementById('botao-serie-d');
    const botaoVoltar = document.getElementById('botao-voltar');
    const selecaoIcon = document.getElementById('selecao-icon');

    // Cria o botão de futebol (Home)
    const footballBtn = document.createElement('button');
    footballBtn.id = 'football-icon';
    footballBtn.innerHTML = '<i class="fas fa-futbol"></i>';
    // Insere antes do botão de voltar
    if (botaoVoltar && botaoVoltar.parentNode) {
        botaoVoltar.parentNode.insertBefore(footballBtn, botaoVoltar);
    }

    let currentSearchScope = 'all'; // Escopo da busca: 'all' ou 'A'
    let developerContainer; // Variável para armazenar a seção do desenvolvedor

    // Seletores da tela de boas-vindas (overlay)
    const welcomeOverlay = document.getElementById('welcome-overlay');
    const closeWelcomeBtn = document.getElementById('close-welcome-btn');

    let allTeams = []; // Array unificado para armazenar todos os times (busca global)

    // Função para buscar os dados dos times do data.json
    async function fetchTimes() {
        try {
            // Carrega os dados de todas as divisões em paralelo baseado na configuração
            const requests = divisions.map(div => fetch(div.file));
            const responses = await Promise.all(requests);

            for (let i = 0; i < divisions.length; i++) {
                const response = responses[i];
                if (!response.ok) throw new Error(`Erro ao carregar ${divisions[i].file}`);
                const data = await response.json();
                divisions[i].data = data; // Armazena os dados na estrutura da divisão correspondente
            }

            // Cria a lista unificada para a busca global
            allTeams = divisions.flatMap(div => div.data);
        } catch (error) {
            console.error("Não foi possível carregar os dados dos times:", error);
            cardContainer.innerHTML = "<p>Erro ao carregar os times. Tente novamente mais tarde.</p>";
        }
    }

    // Função para exibir os cards dos times
    function exibirTimes(listaDeTimes) {
        window.scrollTo(0, 0); // Rola a página para o topo
        cardContainer.innerHTML = ''; // Limpa o container

        listaDeTimes.forEach(time => {
            const card = document.createElement('article');
            card.className = 'card';
            card.innerHTML = `
                <img src="${time.escudo}" alt="Escudo do ${time.nome}">
                <h3>${time.nome}</h3>
                <p>${time.descricao}</p>
                <button class="saiba-mais-btn">Conheça mais</button>
            `;
            const saibaMaisBtn = card.querySelector('.saiba-mais-btn');
            saibaMaisBtn.addEventListener('click', () => mostrarDetalhes(time));
            cardContainer.appendChild(card);
        });

        // Mostra o container de cards e esconde o conteúdo inicial
        cardContainer.style.display = 'grid';
        initialContent.style.display = 'none';
        botaoVoltar.style.display = 'flex'; // Mostra o botão de voltar
        footballBtn.style.display = 'flex'; // Mostra o botão home
        document.body.classList.remove('initial-page'); // Remove a classe do fundo da página inicial
        if (selecaoIcon) selecaoIcon.style.display = 'none';
        if (header) header.classList.add('content-view');
        document.body.classList.remove('developer-page');
    }

    // Função para disparar o confete com as cores do time
    function dispararConfete(cores) {
        if (typeof confetti !== 'function') {
            console.error("Biblioteca de confete não carregada.");
            return;
        }

        // Efeito de explosão de confetes
        const count = 200;
        const defaults = {
            origin: { y: 0.7 },
            colors: cores
        };

        function fire(particleRatio, opts) {
            confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    }

    // Função para mostrar os detalhes de um clube
    function mostrarDetalhes(time) {
        window.scrollTo(0, 0); // Rola a página para o topo
        document.getElementById('detalhe-escudo').src = time.escudo;
        document.getElementById('detalhe-nome').textContent = time.nome;
        document.getElementById('detalhe-ano').textContent = `Fundado em: ${time.ano}`;
        document.getElementById('detalhe-descricao').textContent = time.descricao;
        document.getElementById('detalhe-resumo').innerHTML = time.resumo_detalhado;
        document.getElementById('detalhe-link').href = time.link;

        // Esconde outras seções e mostra os detalhes
        cardContainer.style.display = 'none';
        initialContent.style.display = 'none';
        if(developerContainer) developerContainer.style.display = 'none'; // Garante que o sobre esteja oculto
        detalheContainer.style.display = 'flex';
        botaoVoltar.style.display = 'flex';
        footballBtn.style.display = 'flex';
        if (selecaoIcon) selecaoIcon.style.display = 'none';
        if (header) header.classList.add('content-view');
        document.body.classList.remove('initial-page'); // Remove a classe do fundo da página inicial
        document.body.classList.remove('developer-page');

        // Dispara o confete com as cores do clube!
        if (time.cores && time.cores.length > 0) {
            dispararConfete(time.cores);
        }
    }

    // Função para mostrar a página inicial e esconder as outras seções
    function mostrarPaginaInicial() {
        window.scrollTo(0, 0);
        currentSearchScope = 'all'; // Reseta o escopo da busca para global
        cardContainer.style.display = 'none';
        detalheContainer.style.display = 'none';
        if(developerContainer) developerContainer.style.display = 'none';
        initialContent.style.display = 'flex';
        botaoVoltar.style.display = 'none';
        footballBtn.style.display = 'none';
        buscaInput.value = ''; // Limpa o campo de busca
        if (selecaoIcon) selecaoIcon.style.display = 'block';
        if (header) header.classList.remove('content-view');
        headerTitle.textContent = 'Linha de ataque, jogador! Vamos para cima e busque os times das quatro divisões do Brasil';
        document.body.classList.add('initial-page'); // Adiciona a classe para o fundo da página inicial
        document.body.classList.remove('developer-page');
        buscaInput.placeholder = 'Busque pelo seu time';
    }

    // Função para mostrar a seção Sobre o Desenvolvedor
    function mostrarSobre() {
        window.scrollTo(0, 0);
        
        // Cria o container se ele ainda não existir
        if (!developerContainer) {
            developerContainer = document.createElement('div');
            developerContainer.className = 'developer-container';
            developerContainer.innerHTML = `
                <img src="https://media.licdn.com/dms/image/v2/D4D03AQFmfbyptGgxeg/profile-displayphoto-scale_200_200/B4DZyTf538JIAY-/0/1772001142574?e=1773878400&v=beta&t=prRZrLs5PNAU0LsnfCr2TZzGxCiOwFgeXlYOJ1iORio" alt="Foto do Desenvolvedor" class="developer-photo">
                <h2 style="color: var(--primary-color); margin-bottom: 1rem;">Rafael Damaceno</h2>
                <div class="developer-bio">
                    <h4><i class="fas fa-laptop-code"></i> Sobre o Projeto</h4>
                    <p>Olá! Sou um desenvolvedor apaixonado por tecnologia e futebol. Este projeto "Guia do Torcedor" foi criado para demonstrar minhas habilidades em Front-end, utilizando HTML, CSS Moderno e JavaScript Puro.</p>
                    <h4><i class="fas fa-bullseye"></i> Objetivo</h4>
                    <p>Estou em busca de oportunidades para aplicar meu conhecimento e crescer na área da programação.</p>
                </div>
            `;
            // Insere logo após o main, antes do footer (ou dentro do main)
            document.querySelector('main').appendChild(developerContainer);
        }

        cardContainer.style.display = 'none';
        initialContent.style.display = 'none';
        detalheContainer.style.display = 'none';
        developerContainer.style.display = 'flex';
        botaoVoltar.style.display = 'flex';
        footballBtn.style.display = 'flex';
        if (header) header.classList.add('content-view');
        if (selecaoIcon) selecaoIcon.style.display = 'none';
        document.body.classList.add('developer-page');
        document.body.classList.remove('initial-page');
    }

    // --- Event Listeners ---

    // Ícone da Seleção Brasileira
    if (selecaoIcon) {
        selecaoIcon.addEventListener('click', () => { window.location.href = 'selecao.html'; });
    }

    // Botão "X" para fechar o card de boas-vindas
    closeWelcomeBtn.addEventListener('click', () => {
        welcomeOverlay.style.display = 'none';
        mostrarPaginaInicial();
        // Marca que a mensagem de boas-vindas foi vista nesta sessão
        sessionStorage.setItem('welcomeShown', 'true');
    });

    // Função unificada para selecionar divisão
    function selecionarDivisao(idDivisao) {
        currentSearchScope = idDivisao;
        const divisao = divisions.find(d => d.id === idDivisao);
        
        if (divisao) {
            headerTitle.textContent = `Guia do Torcedor - ${divisao.name}`;
            buscaInput.placeholder = `Busque pelo seu time da ${divisao.name}...`;
            exibirTimes(divisao.data);
            welcomeOverlay.style.display = 'none';
            sessionStorage.setItem('welcomeShown', 'true');
        }
    }

    // Event Listeners para os botões de divisão
    if (botaoVerTodos) botaoVerTodos.addEventListener('click', () => selecionarDivisao('A'));
    if (botaoSerieB) botaoSerieB.addEventListener('click', () => selecionarDivisao('B'));
    if (botaoSerieC) botaoSerieC.addEventListener('click', () => selecionarDivisao('C'));
    if (botaoSerieD) botaoSerieD.addEventListener('click', () => selecionarDivisao('D'));

    // Função auxiliar para normalizar strings (remove acentos e converte para minúsculas)
    function normalizeString(str) {
        return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    // Botão de busca
    botaoBusca.addEventListener('click', () => {
        const termoBusca = buscaInput.value;
        if (termoBusca) {
            const termoNormalizado = normalizeString(termoBusca);
            headerTitle.textContent = 'Resultados da Busca';
            
            let sourceTimes = allTeams; // Por padrão busca em tudo
            
            if (currentSearchScope !== 'all') {
                const currentDiv = divisions.find(d => d.id === currentSearchScope);
                if (currentDiv) sourceTimes = currentDiv.data;
                buscaInput.placeholder = `Busque pelo seu time da ${currentDiv ? currentDiv.name : 'Série'}...`;
            } else {
                buscaInput.placeholder = 'Busque por qualquer time...';
            }

            const resultado = sourceTimes.filter(time => normalizeString(time.nome).includes(termoNormalizado));
            exibirTimes(resultado);
            // Marca que a mensagem de boas-vindas foi vista (caso o usuário busque direto)
            sessionStorage.setItem('welcomeShown', 'true');
            welcomeOverlay.style.display = 'none'; // Garante que o overlay feche
        }
    });

    // Busca ao pressionar Enter
    buscaInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            botaoBusca.click();
        }
    });

    // Botão de voltar principal (contextual)
    botaoVoltar.addEventListener('click', () => {
        // Se estiver na tela de detalhes, volta para a lista de times.
        if (detalheContainer.style.display === 'flex') {
            if (typeof confetti === 'function') confetti.reset();
            detalheContainer.style.display = 'none';
            cardContainer.style.display = 'grid';
            botaoVoltar.style.display = 'flex'; // Mantém o botão visível
            window.scrollTo(0, 0);
            botaoVoltar.blur(); // Remove o foco do botão para evitar acionamento com a tecla Espaço
        }
        else if (developerContainer && developerContainer.style.display === 'flex') {
            // Se estiver na tela Sobre, volta para o início
            mostrarPaginaInicial();
        } 
        // Se estiver na lista de times, volta para a página inicial.
        else if (cardContainer.style.display === 'grid') {
            mostrarPaginaInicial();
        }
    });

    // Botão Home (Bola de Futebol)
    footballBtn.addEventListener('click', (e) => {
        e.preventDefault();
        mostrarPaginaInicial();
    });

    // --- Lógica de Inicialização ---

    // Verifica se a mensagem de boas-vindas já foi exibida nesta sessão
    if (sessionStorage.getItem('welcomeShown')) {
        // Se já foi, esconde a tela de boas-vindas e mostra a página inicial
        welcomeOverlay.style.display = 'none';
        mostrarPaginaInicial();
    }
    // Se não foi, o comportamento padrão (CSS) de exibir o overlay já acontece.

    // Inicia a aplicação buscando os dados
    fetchTimes();

    // Adiciona ícones de redes sociais no rodapé
    const footerLinks = document.querySelector('.footer-links');
    if (footerLinks) {
        // Remove links de texto antigos se existirem
        const links = footerLinks.querySelectorAll('a');
        links.forEach(link => {
            const text = link.textContent.toLowerCase();
            if (text.includes('linkedin') || text.includes('github')) {
                const li = link.closest('li');
                if (li) li.remove();
            }
        });

        const linkedinLi = document.createElement('li');
        linkedinLi.innerHTML = '<a href="https://www.linkedin.com/in/rafael-damaceno-065887213" target="_blank"><i class="fab fa-linkedin"></i></a>';
        footerLinks.appendChild(linkedinLi);

        const githubLi = document.createElement('li');
        githubLi.innerHTML = '<a href="https://github.com/rafaeldamaceno47-star" target="_blank"><i class="fab fa-github"></i></a>';
        footerLinks.appendChild(githubLi);

        // Adiciona botão "Sobre" (ícone de usuário)
        const aboutLi = document.createElement('li');
        aboutLi.innerHTML = '<a href="#" title="Sobre o Desenvolvedor"><i class="fas fa-user-tie"></i></a>';
        aboutLi.querySelector('a').addEventListener('click', (e) => { 
            e.preventDefault(); 
            if (developerContainer && developerContainer.style.display === 'flex') {
                mostrarPaginaInicial();
            } else {
                mostrarSobre(); 
            }
        });
        footerLinks.appendChild(aboutLi);

        // Adiciona Copyright Profissional
        const footer = document.querySelector('.footer');
        if (footer && !document.getElementById('footer-copy')) {
            const copyDiv = document.createElement('div');
            copyDiv.id = 'footer-copy';
            copyDiv.style.marginTop = '10px';
            copyDiv.innerHTML = `<p style="font-size: 0.9rem; opacity: 0.8;">&copy; ${new Date().getFullYear()} Guia do Torcedor. Todos os direitos reservados.</p>`;
            footer.appendChild(copyDiv);
        }
    }
});