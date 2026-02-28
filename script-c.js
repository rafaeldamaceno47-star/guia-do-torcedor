document.addEventListener('DOMContentLoaded', () => {
    // Garante que a página sempre comece no topo ao ser recarregada
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Seletores de elementos do DOM
    const cardContainer = document.getElementById('card-container');
    const buscaInput = document.getElementById('busca');
    const botaoBusca = document.getElementById('botao-busca');
    const detalheContainer = document.getElementById('detalhe-clube-container');
    const botaoVoltar = document.getElementById('botao-voltar-serie');
    const header = document.querySelector('header');
    const mainContent = document.querySelector('main');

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
    let todosOsTimes = []; // Array para armazenar todos os times da Série C

    // Função para buscar os dados dos times do data-c.json
    async function fetchTimes() {
        try {
            const response = await fetch('data-c.json');
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            const times = await response.json();
            // Ordena os times em ordem alfabética pelo nome
            todosOsTimes = times.sort((a, b) => a.nome.localeCompare(b.nome));
            exibirTimes(todosOsTimes);
        } catch (error) {
            console.error("Não foi possível carregar os dados dos times da Série C:", error);
            cardContainer.innerHTML = "<p class='no-results-message'>Erro ao carregar os times. Tente novamente mais tarde.</p>";
        }
    }

    // Função para exibir os cards dos times
    function exibirTimes(listaDeTimes) {
        cardContainer.innerHTML = ''; // Limpa o container
        detalheContainer.style.display = 'none';
        cardContainer.style.display = 'grid';
        botaoVoltar.href = 'index.html'; // Garante que o botão voltar leve para o início
        footballBtn.style.display = 'flex'; // Mostra o botão home
        if(developerContainer) developerContainer.style.display = 'none';

        if (listaDeTimes.length === 0) {
            cardContainer.innerHTML = "<p class='no-results-message'>Nenhum time encontrado.</p>";
            return;
        }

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
    }

    // Função para disparar o confete com as cores do time
    function dispararConfete(cores) {
        if (typeof confetti !== 'function') return;
        confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 },
            colors: cores
        });
    }

    // Função para mostrar os detalhes de um clube
    function mostrarDetalhes(time) {
        window.scrollTo(0, 0);

        // Preenche o card de detalhes (que já existe no HTML, mas está escondido)
        detalheContainer.innerHTML = `
            <div class="detalhe-clube-card">
                <img id="detalhe-escudo" src="${time.escudo}" alt="Escudo do ${time.nome}">
                <h2 id="detalhe-nome">${time.nome}</h2>
                <p id="detalhe-ano">Fundado em: ${time.ano}</p>
                <p id="detalhe-descricao">${time.descricao}</p>
                <div id="detalhe-resumo" class="detalhe-resumo-texto">${time.resumo_detalhado}</div>
                <a id="detalhe-link" href="${time.link}" target="_blank" rel="noopener noreferrer" class="detalhe-link-site">Site oficial do clube</a>
            </div>
        `;

        cardContainer.style.display = 'none';
        detalheContainer.style.display = 'flex';
        if(developerContainer) developerContainer.style.display = 'none';
        footballBtn.style.display = 'flex';

        // Faz o botão voltar recarregar a página para mostrar a lista novamente
        botaoVoltar.href = 'serie-c.html';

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

    // Função auxiliar para normalizar strings (remove acentos e converte para minúsculas)
    function normalizeString(str) {
        return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    // --- Event Listeners ---

    // Botão de busca
    botaoBusca.addEventListener('click', () => {
        const termoBusca = buscaInput.value;
        const termoNormalizado = normalizeString(termoBusca);
        const resultado = todosOsTimes.filter(time => normalizeString(time.nome).includes(termoNormalizado));
        exibirTimes(resultado);
    });

    // Busca ao pressionar Enter
    buscaInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            botaoBusca.click();
        }
    });

    // Evento global para o botão de voltar
    botaoVoltar.addEventListener('click', (e) => {
        if (detalheContainer.style.display === 'flex') {
            e.preventDefault();
            detalheContainer.style.display = 'none';
            cardContainer.style.display = 'grid';
            window.scrollTo(0, 0);
        } else if (developerContainer && developerContainer.style.display === 'flex') {
            e.preventDefault();
            developerContainer.style.display = 'none';
            cardContainer.style.display = 'grid';
            document.body.classList.remove('developer-page');
            window.scrollTo(0, 0);
        }
    });

    // Inicia a aplicação buscando os dados
    fetchTimes();

    // Adiciona ícones de redes sociais no rodapé
    const footerLinks = document.querySelector('.footer-links');
    if (footerLinks) {
        footerLinks.innerHTML = '';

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