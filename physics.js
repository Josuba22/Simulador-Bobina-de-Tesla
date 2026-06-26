// Arquivo: physics.js
// Responsabilidade: Processar exclusivamente as leis do Eletromagnetismo.
// Não contém NENHUMA referência ao HTML, Document, ou CSS.

class FísicaTesla {
  /**
   * Calcula as grandezas eletromagnéticas do transformador ressonante.
   * @param {number} Vin - Tensão de entrada (Bateria)
   * @param {number} N1 - Número de espiras da bobina primária (Fio grosso)
   * @param {number} N2 - Número de espiras da bobina secundária (Fio fino)
   * @param {number} distancia - Distância da lâmpada à bobina (em cm)
   * @returns {Object} - Objeto contendo os resultados matemáticos
   */
  static simular(Vin, N1, N2, distancia) {
    // 1. INDUÇÃO E MULTIPLICAÇÃO DE TENSÃO
    // A proporção de espiras eleva a tensão. Ex: 9V em 3 espiras para 300 espiras vira 900V [1].
    let V_out = Vin * (N2 / N1);

    // 2. CÁLCULO DA FREQUÊNCIA DE RESSONÂNCIA
    // Baseado na fórmula f0 = 1 / (2 * pi * sqrt(L * C)) [3, 4].
    const C_parasita = 0.00000000001; // Capacitância fixa simulada do topo
    const L_secundaria = N2 * N2 * 0.000001; // Indutância que varia com as espiras

    let f0 = 1 / (2 * Math.PI * Math.sqrt(L_secundaria * C_parasita));
    let frequencia_kHz = f0 / 1000;

    // 3. TRANSFERÊNCIA DE ENERGIA SEM FIO (CAMPO PRÓXIMO)
    // Calcula a força do campo elétrico capaz de excitar o gás rarefeito [2].
    const fatorAjuste = 0.5;
    let forcaCampo = (V_out / distancia) * fatorAjuste;

    // Limita a saída máxima a 100% para não gerar valores irreais
    if (forcaCampo > 100) forcaCampo = 100;

    // Retorna um "pacote" (Objeto) com os resultados prontos
    return {
      tensaoSaida: V_out,
      frequenciaRessonancia: frequencia_kHz,
      intensidadeCampo: forcaCampo,
    };
  }
}
