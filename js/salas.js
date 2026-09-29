document.getElementById('formSala').addEventListener('submit', function(event) {
    event.preventDefault();

    // 1. Pegar os dados digitados na tela
    const sala = {
        id: Date.now(),
        nome: document.getElementById('nomeSala').value,
        capacidade: document.getElementById('capacidade').value,
        tipo: document.getElementById('tipoSala').value
    };

    // 2. Buscar as salas que já estão salvas no baú (localStorage)
    let salas = JSON.parse(localStorage.getItem('salas')) || [];

    // 3. Adicionar a nova sala na lista
    salas.push(sala);

    // 4. Salvar de volta no localStorage
    localStorage.setItem('salas', JSON.stringify(salas));

    alert('Sala cadastrada com sucesso!');
    document.getElementById('formSala').reset();
});