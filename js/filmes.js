document.getElementById('formFilme').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar ao enviar o formulário

    // 1. Pegar os valores digitados nos campos
    const filme = {
        id: Date.now(), // Gera um ID único para o filme
        titulo: document.getElementById('titulo').value,
        genero: document.getElementById('genero').value,
        descricao: document.getElementById('descricao').value,
        classificacao: document.getElementById('classificacao').value,
        duracao: document.getElementById('duracao').value,
        dataEstreia: document.getElementById('dataEstreia').value
    };

    // 2. Buscar a lista de filmes já existentes no localStorage (ou criar uma nova se estiver vazia)
    let filmes = JSON.parse(localStorage.getItem('filmes')) || [];

    // 3. Adicionar o novo filme na lista
    filmes.push(filme);

    // 4. Salvar a lista atualizada de volta no localStorage em formato de texto (JSON)
    localStorage.setItem('filmes', JSON.stringify(filmes));

    alert('Filme cadastrado com sucesso!');
    document.getElementById('formFilme').reset(); // Limpa os campos do formulário
});