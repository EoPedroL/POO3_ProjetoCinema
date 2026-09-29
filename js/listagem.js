document.addEventListener('DOMContentLoaded', function() {
    carregarSessoes();
});

function carregarSessoes() {
    const conteiner = document.getElementById('listaSessoes');
    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];

    if (sessoes.length === 0) {
        conteiner.innerHTML = `<div class="col-12"><p class="alert alert-info">Nenhuma sessão cadastrada até o momento.</p></div>`;
        return;
    }

    conteiner.innerHTML = '';

    sessoes.forEach(sessao => {
        // Formatar a data para ficar bonita (dd/mm/aaaa hh:mm)
        const dataFormatada = new Date(sessao.dataHora).toLocaleString('pt-BR');

        const cardHtml = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title text-primary">${sessao.filmeTitulo}</h5>
                        <p class="card-text mb-1"><strong>Sala:</strong> ${sessao.salaNome}</p>
                        <p class="card-text mb-1"><strong>Data/Hora:</strong> ${dataFormatada}</p>
                        <p class="card-text mb-1"><strong>Tipo:</strong> ${sessao.idioma} - ${sessao.formato}</p>
                        <p class="card-text text-success fs-5"><strong>Preço:</strong> R$ ${parseFloat(sessao.preco).toFixed(2)}</p>
                    </div>
                    <div class="card-footer bg-white border-top-0">
                        <button class="btn btn-success w-100" onclick="comprarIngresso(${sessao.id})">Comprar Ingresso</button>
                    </div>
                </div>
            </div>
        `;
        conteiner.innerHTML += cardHtml;
    });
}

// Redireciona para a página de venda passando o ID da sessão escolhida na URL
function comprarIngresso(sessaoId) {
    window.location.href = `venda-ingressos.html?sessaoId=${sessaoId}`;
}