document.getElementById('agro-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar

    // Captação dos valores digitados pelo usuário (Corrigido!)
    const area = parseFloat(document.getElementById('area').value);
    const sistema = document.getElementById('sistema').value;
    const dias = parseInt(document.getElementById('dias').value);

    // Validação simples de segurança
    if (!area || !sistema || !dias) return;

    // Consumo base estimado de água por hectare por dia (em litros)
    const consumoBasePorHectare = 45000; 
    let consumoTotal = area * consumoBasePorHectare * dias;
    
    let eficiencia = 0;
    let economiaPotencial = 0;
    let diagnosticoText = "";

    // Lógica matemática baseada no sistema escolhido
    if (sistema === 'sulco') {
        eficiencia = 50; // 50% de eficiência (muito desperdício)
        // Se mudasse para gotejamento, economizaria cerca de 40% da água gasta
        economiaPotencial = consumoTotal * 0.40; 
        diagnosticoText = "A irrigação por sulco apresenta alta taxa de evaporação e infiltração excessiva. Recomendamos a transição para sistemas microaspersores ou gotejamento para reduzir drasticamente o desperdício.";
    } else if (sistema === 'aspersao') {
        eficiencia = 75; // 75% de eficiência
        economiaPotencial = consumoTotal * 0.15;
        diagnosticoText = "A aspersão comum é moderadamente eficiente, mas ainda perde água com o vento e calor. Utilizar sensores de umidade no solo pode otimizar as janelas de rega.";
    } else if (sistema === 'gotejamento') {
        eficiencia = 90; // 90% de eficiência (excelente)
        economiaPotencial = 0; // Já está no modelo ideal
        diagnosticoText = "Parabéns! O sistema de gotejamento aplica a água direto na raiz, mantendo a máxima eficiência. Você está alinhado com as melhores práticas de sustentabilidade no campo.";
    }

    // Atualização dos dados na interface gráfica
    document.getElementById('consumo-total').innerText = `${consumoTotal.toLocaleString('pt-BR')} L`;
    document.getElementById('eficiencia-nivel').innerText = `${eficiencia}%`;
    document.getElementById('economia-agua').innerText = `${economiaPotencial.toLocaleString('pt-BR')} L`;
    document.getElementById('diagnostico').innerText = diagnosticoText;

    // Exibe a caixinha de resultados removendo a classe "hidden"
    document.getElementById('resultado').classList.remove('hidden');
    
    // Rolagem suave até o resultado gerado
    document.getElementById('resultado').scrollIntoView({ behavior: 'smooth' });
});