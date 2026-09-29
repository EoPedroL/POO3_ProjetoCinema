document.addEventListener('DOMContentLoaded', function() {
    carregarSessoes();
});

function carregarSessoes() {
    const selectSessao = document.getElementById('selectSessao');
    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];

    // Pegar o ID da sessão vindo da URL (ex: venda-ingressos.html?sessaoId=123)
    const urlParams = new URLSearchParams(window.location.search);
    const sessaoIdURL = urlParams.get('sessaoId');

    sessoes.forEach(sessao => {
        const option = document.createElement('option');
        option.value = sessao.id;
        
        const dataFormatada = new Date(sessao.dataHora).toLocaleString('pt-BR');
        option.textContent = `${sessao.filmeTitulo} - ${sessao.salaNome} (${dataFormatada})`;

        // Se o ID da URL for igual ao da sessão, já deixa selecionado!
        if (sessaoIdURL && sessao.id == sessaoIdURL) {
            option.selected = true;
        }

        selectSessao.appendChild(option);
    });
}

// Salvar a Venda de Ingresso
document.getElementById('formVenda').addEventListener('submit', function(event) {
    event.preventDefault();

    const ingresso = {
        id: Date.now(),
        sessaoId: document.getElementById('selectSessao').value,
        nomeCliente: document.getElementById('nomeCliente').value,
        cpf: document.getElementById('cpfCliente').value,
        assento: document.getElementById('assento').value,
        tipoPagamento: document.getElementById('tipoPagamento').value
    };

    let ingressos = JSON.parse(localStorage.getItem('ingressos')) || [];
    ingressos.push(ingresso);

    localStorage.setItem('ingressos', JSON.stringify(ingressos));

    alert('🎟️ Venda realizada com sucesso!');
    document.getElementById('formVenda').reset();
});