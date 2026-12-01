document.getElementById('formSala').addEventListener('submit', function(event) {
    event.preventDefault();

    const sala = {
        id: Date.now(),
        nome: document.getElementById('nomeSala').value,
        capacidade: document.getElementById('capacidade').value,
        tipo: document.getElementById('tipoSala').value
    };

    let salas = JSON.parse(localStorage.getItem('salas')) || [];

    salas.push(sala);

    localStorage.setItem('salas', JSON.stringify(salas));

    alert('Sala cadastrada com sucesso!');
    document.getElementById('formSala').reset();
});