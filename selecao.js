document.addEventListener('DOMContentLoaded', () => {
    const detalheContainer = document.getElementById('detalhe-selecao-container');

    const selecaoData = {
        nome: "Seleção Brasileira",
        escudo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Flag_of_Brazil.svg/255px-Flag_of_Brazil.svg.png",
        cores: ["#009c3b", "#fddc0a", "#002776"],
        resumo_detalhado: `
            <h4>História: A Pátria de Chuteiras</h4>
            <p>A Seleção Brasileira é a seleção de futebol mais bem-sucedida da história das Copas do Mundo, sendo a única a ter participado de todas as edições e a maior campeã, com cinco títulos. Conhecida como 'Amarelinha' ou 'Canarinho', sua camisa é um símbolo de identidade nacional e de um futebol arte, alegre e vencedor.</p>
            
            <h4>O Maior Ídolo: Pelé, o Rei do Futebol</h4>
            <p>Edson Arantes do Nascimento, o Pelé, é o maior jogador de todos os tempos e o grande símbolo da Seleção. Único jogador a vencer três Copas do Mundo (1958, 1962 e 1970), ele marcou 77 gols em 92 jogos oficiais, encantando o mundo com seu talento e transformando o Brasil na 'Pátria de Chuteiras'.</p>
            
            <h4>Rivalidade: O Superclássico das Américas</h4>
            <p>A rivalidade contra a Argentina é uma das maiores do futebol mundial. O 'Superclássico das Américas' é um duelo que para o continente, envolvendo os dois países de maior tradição no futebol sul-americano e confrontos históricos entre craques como Pelé e Maradona, e mais recentemente, Neymar e Messi.</p>
            
            <h4>O Estádio: Maracanã, o Templo do Futebol</h4>
            <p>Embora a Seleção jogue por todo o país, o Estádio do Maracanã, no Rio de Janeiro, é seu palco mais icônico. Foi lá que o Brasil sediou duas finais de Copa do Mundo (1950 e 2014) e viveu momentos de glória e drama que marcaram a história do esporte.</p>
            
            <h4>O Mascote: Canarinho</h4>
            <p>O mascote da Seleção é o Canarinho, que também dá nome à equipe. O apelido surgiu após a Copa de 1950, quando se decidiu abandonar o uniforme branco e adotar o amarelo, inspirado no canário-da-terra. O mascote atual, apelidado de 'Canarinho Pistola' pela torcida, representa a garra e a paixão do torcedor brasileiro.</p>
            
            <h4>Principais Títulos</h4>
            <ul>
                <li>Copa do Mundo da FIFA: 5 (1958, 1962, 1970, 1994, 2002)</li>
                <li>Copa das Confederações: 4 (1997, 2005, 2009, 2013)</li>
                <li>Copa América: 9 (1919, 1922, 1949, 1989, 1997, 1999, 2004, 2007, 2019)</li>
            </ul>
        `
    };

    function mostrarDetalhesSelecao(data) {
        window.scrollTo(0, 0);
        detalheContainer.innerHTML = `
            <div class="detalhe-selecao-card">
                <img id="detalhe-selecao-escudo" src="${data.escudo}" alt="Escudo da ${data.nome}">
                <h2 id="detalhe-selecao-nome">${data.nome}</h2>
                <div class="detalhe-selecao-resumo-texto">${data.resumo_detalhado}</div>
            </div>
        `;
        if (data.cores && data.cores.length > 0) {
            dispararConfete(data.cores);
        }
    }

    function dispararConfete(cores) {
        if (typeof confetti !== 'function') return;
        confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 },
            colors: cores
        });
    }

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

        const footer = document.querySelector('.footer');
        if (footer && !document.getElementById('footer-copy')) {
            const copyDiv = document.createElement('div');
            copyDiv.id = 'footer-copy';
            copyDiv.style.marginTop = '10px';
            copyDiv.innerHTML = `<p style="font-size: 0.9rem; opacity: 0.8;">&copy; ${new Date().getFullYear()} Guia do Torcedor. Todos os direitos reservados.</p>`;
            footer.appendChild(copyDiv);
        }
    }

    mostrarDetalhesSelecao(selecaoData);
});