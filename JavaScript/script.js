// Mapeamento dos elementos HTML

const planoCards = document.querySelectorAll('.planCard');
const inputReal = document.getElementById('value');
const botaoCalcular = document.querySelector('calculateCustom');
const areaResultado = document.querySelector('resultText');

//função principal de calculo de tempo e troco

function executarSimulacao() {

    //pega o valor digitado no input
    let valorDigitado = parseFloat(inputReal.value.replace(',', '.'));
    //regra para não termos números negativos ou número menor que R$1,00
    if(isNaN(valorDigitado) || valorDigitado < 1.00) {
        areaResultado.innerHTML = `<span style="color: #000000; font-weight: bold;">Valor inserido insuficiente!</span>`;
        return;
    }

    let minutosAdquiridos = 0;
    let valorTroco = 0;

    //definição de tempo baseado nos valores fixos

    if(valorDigitado >= 1.00 && valorDigitado < 1.75) {
        minutosAdquiridos = 30;
        valorTroco = valorDigitado - 1.00;
    }   else if (valorDigitado >= 1.75 && valorDigitado < 3.00) {
        minutosAdquiridos = 60;
        valorTroco = valorDigitado - 1.75;
    }   else if (valorDigitado >= 3.00) {
        minutosAdquiridos = 120;
        valorTroco = valorDigitado - 3.00;
    }

    //formatação do troco para exibir em R$
    let trocoEmMoeda = valorTroco.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});

    //atualiza a área do resultado
    if(valorTroco > 0) {
        areaResultado.innerHTML = `Tempo liberado: <strong>${minutosAdquiridos} minutos.</strong><br>Seu troco: ${trocoEmMoeda}</strong>`;
    }   else {
        areaResultado.innerHTML = `Tempo liberado: <strong>${minutosAdquiridos} minutos.</strong>`;
    }
}

//interações com os botões

planoCards.forEach(card => {
    card.addEventListener('click', () => {
        //remover o estado ativo de um botão
        planoCards.foreach(c => {
            c.classList.remove('selectedPlan');
            c.removeAttribute('aria-current');
        });

        //adiciona o estado ativo no botão clicado
        card.classList.add('selectedPlan');
        card.setAttribute('aria-current', true);

        //captura o valor do atributo "Data-value", converte e joga no formato input
        const valorDoPlano = card.getAttribute('data-value');
        inputReal.value = parseFloat(valorDoPlano).toFixed(2).replace(',', '.');

        //executa o código
        executarSimulacao();
    });
});

//escuta o clique no botão principal
botaoCalcular.addEventListener('click', executarSimulacao);