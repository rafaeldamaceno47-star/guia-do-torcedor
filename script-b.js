    document.addEventListener('DOMContentLoaded', () => {
    // Garante que a página sempre comece no topo ao ser recarregada
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Seletores de elementos do DOM
    const cardContainer = document.getElementById('card-container'); // Onde os cards aparecem
    const detalheContainer = document.getElementById('detalhe-clube-container'); // Onde os detalhes aparecem
    const botaoVoltar = document.querySelector('header .botao-voltar'); // Botão de voltar no header
    const campoBusca = document.getElementById('busca');
    const botaoBusca = document.getElementById('botao-busca');
    
    // Cria o botão de futebol (Home)
    const footballBtn = document.createElement('button');
    footballBtn.id = 'football-icon';
    footballBtn.innerHTML = '<i class="fas fa-futbol"></i>';
    // Insere antes do botão de voltar
    if (botaoVoltar && botaoVoltar.parentNode) {
        botaoVoltar.parentNode.insertBefore(footballBtn, botaoVoltar);
    }
    footballBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'index.html';
    });

    let developerContainer; // Variável para armazenar a seção do desenvolvedor
    let timesSerieB = []; // Array para armazenar os times da Série B

    // Função para buscar os dados dos times do data-b.json
    async function fetchTimes() {
        try {
            const response = await fetch('data-b.json');

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            timesSerieB = await response.json();

            exibirTimes(timesSerieB); // Exibe apenas os times da Série B inicialmente
        } catch (error) {
            console.error("Não foi possível carregar os dados dos times:", error);
            cardContainer.innerHTML = "<p>Erro ao carregar os times. Tente novamente mais tarde.</p>";
        }
    }

    // Função para filtrar e exibir os times
    function normalizeString(str) {
        return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function filtrarTimes() {
        const termoBusca = normalizeString(campoBusca.value);
        const timesFiltrados = timesSerieB.filter(time => 
            normalizeString(time.nome).includes(termoBusca)
        );
        exibirTimes(timesFiltrados);
        if (timesFiltrados.length === 0) {
            cardContainer.innerHTML = `<p class="no-results-message">Nenhum time encontrado para "${campoBusca.value}".</p>`;
        }
    }

    // Função para exibir os cards dos times
    function exibirTimes(listaDeTimes) {
        window.scrollTo(0, 0);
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

        // Garante que a lista de times esteja visível e os detalhes escondidos
        cardContainer.style.display = 'grid';
        detalheContainer.style.display = 'none';
        botaoVoltar.style.display = 'block'; // Mostra o botão de voltar
        footballBtn.style.display = 'flex'; // Mostra o botão home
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
        
        // Preenche os dados na tela de detalhes (mesmo que estejam vazios por enquanto)
        document.getElementById('detalhe-escudo').src = time.escudo;
        document.getElementById('detalhe-nome').textContent = time.nome;
        document.getElementById('detalhe-ano').textContent = time.ano ? `Fundado em: ${time.ano}` : '';
        document.getElementById('detalhe-descricao').textContent = time.descricao;
        document.getElementById('detalhe-resumo').innerHTML = time.resumo_detalhado || '<p>Mais informações em breve.</p>';
        const linkSite = document.getElementById('detalhe-link');
        if (time.link) {
            linkSite.href = time.link;
            linkSite.style.display = 'inline-block';
        } else {
            linkSite.style.display = 'none';
        }

        // Esconde a lista de times e mostra a tela de detalhes
        cardContainer.style.display = 'none';
        detalheContainer.style.display = 'flex';
        if(developerContainer) developerContainer.style.display = 'none';
        footballBtn.style.display = 'flex';

        // Dispara o confete com as cores do clube!
        if (time.cores && time.cores.length > 0) {
            dispararConfete(time.cores);
        }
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
            document.querySelector('main').appendChild(developerContainer);
        }

        cardContainer.style.display = 'none';
        detalheContainer.style.display = 'none';
        developerContainer.style.display = 'flex';
        document.body.classList.add('developer-page');
    }

    // Inicia a aplicação buscando os dados
    fetchTimes();

    // Eventos para a busca
    botaoBusca.addEventListener('click', filtrarTimes);
    campoBusca.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            filtrarTimes();
        }
    });
    // Evento para o botão de voltar
    botaoVoltar.addEventListener('click', (e) => {
        // Se estiver na tela de detalhes, volta para a lista de times
        if (detalheContainer.style.display === 'flex') {            
            e.preventDefault(); // Impede que o link navegue para index.html
            if (typeof confetti === 'function') {
                confetti.reset(); // Para a animação de confete
            }
            detalheContainer.style.display = 'none';
            cardContainer.style.display = 'grid';
            window.scrollTo(0, 0);
        } else if (developerContainer && developerContainer.style.display === 'flex') {
            e.preventDefault();
            developerContainer.style.display = 'none';
            cardContainer.style.display = 'grid';
            document.body.classList.remove('developer-page');
            window.scrollTo(0, 0);
        } else {
            // Se já estiver na lista, volta para a página inicial
            window.location.href = 'index.html';
        }
    });

    // Adiciona ícones de redes sociais no rodapé
    const footerLinks = document.querySelector('.footer-links');
    if (footerLinks) {
        footerLinks.innerHTML = ''; // Limpa para evitar duplicatas

        const linkedinLi = document.createElement('li');
        linkedinLi.innerHTML = '<a href="https://www.linkedin.com/in/rafael-damaceno-065887213" target="_blank"><i class="fab fa-linkedin"></i></a>';
        footerLinks.appendChild(linkedinLi);

        const githubLi = document.createElement('li');
        githubLi.innerHTML = '<a href="https://github.com/rafaeldamaceno47-star" target="_blank"><i class="fab fa-github"></i></a>';
        footerLinks.appendChild(githubLi);

        const aboutLi = document.createElement('li');
        aboutLi.innerHTML = '<a href="#" title="Sobre o Desenvolvedor"><i class="fas fa-user-tie"></i></a>';
        aboutLi.querySelector('a').addEventListener('click', (e) => { 
            e.preventDefault(); 
            if (developerContainer && developerContainer.style.display === 'flex') {
                developerContainer.style.display = 'none';
                cardContainer.style.display = 'grid';
                document.body.classList.remove('developer-page');
            } else {
                mostrarSobre(); 
            }
        });
        footerLinks.appendChild(aboutLi);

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