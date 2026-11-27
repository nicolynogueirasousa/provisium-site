const simulacao = document.getElementById('simulacao');
const pessoas = document.getElementById('pessoas');
const meses = document.getElementById('meses');
const resultado = document.getElementById('resultado');

simulacao.addEventListener('submit', function (evento){
    evento.preventDefault();

    const diasViagem = Number(meses.value) * 30;
    const diasReserva = 90;
    const diasTotal = diasViagem + diasReserva;
    const quilosPorPessoaPorDia = 0.84;
    const total = (Number(pessoas.value) * diasTotal * quilosPorPessoaPorDia)
        .toLocaleString('pt-Br', {maximumFractionDigits: 2 });

    resultado.textContent = diasViagem  + 'dias de viagem+' + diasReserva
    + ' dias de reserva = ' + diasTotal + ' dias. Total estimado: '
    + total + ' kg de alimentos na simulação.'; 
});

const alimento = document.getElementById('alimento');
const dica = document.getElementById('dica');

const dicas = {
    carne: 'A carne salgada deve ser transportada em barris com sal. O sal ajuda a conservá-la durante a travessia.',
    peixe: 'O peixe pode ser levado seco ou salgado. A secagem ajuda a conserva-lo.',
    biscoito: ' O biscoito é guardado seco, protegido de respingos e da umidade.'
};

alimento.addEventListener('change', function () {
    dica.textContent = dicas[alimento.value] || '';
});
