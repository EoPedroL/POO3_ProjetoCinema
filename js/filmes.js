document.getElementById('formFilme').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const filme = {
        id: Date.now(), 
        titulo: document.getElementById('titulo').value,
        genero: document.getElementById('genero').value,
        descricao: document.getElementById('descricao').value,
        classificacao: document.getElementById('classificacao').value,
        duracao: document.getElementById('duracao').value,
        dataEstreia: document.getElementById('dataEstreia').value
    };

    let filmes = JSON.parse(localStorage.getItem('filmes')) || [];

    filmes.push(filme);

    localStorage.setItem('filmes', JSON.stringify(filmes));

    alert('Filme cadastrado com sucesso!');
    document.getElementById('formFilme').reset();
});