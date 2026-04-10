function salvarProntuario() {

    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const genero = document.getElementById("genero").value;
    const temperatura = document.getElementById("temperatura").value;
    const frequencia = document.getElementById("frequencia").value;
    const pressao = document.getElementById("pressao").value;
    const saturacao = document.getElementById("saturacao").value;
    const evolucao = document.getElementById("descricao").value;

    const medicamento = document.getElementById("med_nome").value;
    const dosagem = document.getElementById("med_dose").value;
    const via = document.getElementById("med_via").value;
    const frequenciaMed = document.getElementById("med_freq").value;

    if (!nome || !idade || !evolucao) {
        alert("Por favor, preencha os campos obrigatórios (Nome, Idade e Evolução).");
        return;
    }

    let resultado = `
        <h5 class="border-bottom pb-2">Resumo do Prontuário</h5>
        <div class="row">
            <div class="col-6">
                <p><strong>Paciente:</strong> ${nome}</p>
                <p><strong>Idade:</strong> ${idade} anos</p>
                <p><strong>Gênero:</strong> ${genero}</p>
            </div>
            <div class="col-6">
                <p><strong>Pressão Arterial:</strong> ${pressao} mmHg</p>
                <p><strong>Temperatura:</strong> ${temperatura}°C</p>
                <p><strong>Frequência Cardíaca:</strong> ${frequencia} bpm | <strong>Sat:</strong> ${saturacao}%</p>
            </div>
        </div>
        <hr>
        <p><strong>Evolução:</strong> ${evolucao}</p>
        <p><strong>Prescrição:</strong> (${medicamento}) - (${dosagem}) - ${via} - ${frequenciaMed}</p>
    `;

    let caixa = document.getElementById("resultado");
    caixa.innerHTML = resultado;
    caixa.classList.remove("d-none");

    let toastElement = document.getElementById('toastsucesso');
    let toast = new bootstrap.Toast(toastElement);
    toast.show();
}