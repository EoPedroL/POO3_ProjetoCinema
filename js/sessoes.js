// Executa essa função assim que a página é carregada
document.addEventListener('DOMContentLoaded', function() {
    carregarFilmesESalas();
});

function carregarFilmesESalas() {
    const selectFilme = document.getElementById('selectFilme');
    const selectSala = document.getElementById('selectSala');

    // Buscar do localStorage
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const salas = JSON.parse(localStorage.getItem('salas')) || [];

    // Preencher o select de filmes
    filmes.forEach(filme => {
        const option = document.createElement('option');
        option.value = filme.id; // Usamos o ID para identificar
        option.textContent = filme.titulo;
        selectFilme.appendChild(option);
    });

    // Preencher o select de salas
    salas.forEach(sala => {
        const option = document.createElement('option');
        option.value = sala.id; // Usamos o ID para identificar
        option.textContent = `${sala.nome} (${sala.tipo})`;
        selectSala.appendChild(option);
    });
}

// Salvar a Sessão
document.getElementById('formSessao').addEventListener('submit', function(event) {
    event.preventDefault();

    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const salas = JSON.parse(localStorage.getItem('salas')) || [];

    const filmeId = document.getElementById('selectFilme').value;
    const salaId = document.getElementById('selectSala').value;

    // Encontrar os objetos completos do filme e da sala pelos seus IDs
    const filmeEncontrado = filmes.find(f => f.id == filmeId);
    const salaEncontrada = salas.find(s => s.id == salaId);

    const sessao = {
        id: Date.now(),
        filmeId: filmeId,
        filmeTitulo: filmeEncontrado ? filmeEncontrado.titulo : '',
        salaId: salaId,
        salaNome: salaEncontrada ? salaEncontrada.nome : '',
        dataHora: document.getElementById('dataHora').value,
        preco: document.getElementById('preco').value,
        idioma: document.getElementById('idioma').value,
        formato: document.getElementById('formato').value
    };

    let sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];
    sessoes.push(sessao);

    localStorage.setItem('sessoes', JSON.stringify(sessoes));

    alert('Sessão cadastrada com sucesso!');
    document.getElementById('formSessao').reset();
});