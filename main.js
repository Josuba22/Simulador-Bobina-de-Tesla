// Arquivo: main.js
// Responsabilidade: Ligar as regras da Física (physics.js) à tela (HTML/CSS).

// 1. MAPEAMENTO DO HARDWARE VIRTUAL (DOM)
const inTensao = document.getElementById("input-tensao");
const inPrimaria = document.getElementById("input-primaria");
const inSecundaria = document.getElementById("input-secundaria");
const inDistancia = document.getElementById("input-distancia");

const valTensao = document.getElementById("val-tensao");
const valPrimaria = document.getElementById("val-primaria");
const valSecundaria = document.getElementById("val-secundaria");
const valDistancia = document.getElementById("val-distancia");

const outTensao = document.getElementById("out-tensao");
const outFreq = document.getElementById("out-freq");
const outCampo = document.getElementById("out-campo");

const uiLampada = document.getElementById("ui-lampada");
const uiPrimaria = document.getElementById("ui-primaria");

// 2. FUNÇÃO QUE OPERA O PAINEL DE CONTROLE
function atualizarPainel() {
  // Coleta as "chaves de força" e "potenciômetros" da nossa usina
  const V_in = parseFloat(inTensao.value);
  const N1 = parseFloat(inPrimaria.value);
  const N2 = parseFloat(inSecundaria.value);
  const distancia = parseFloat(inDistancia.value);

  // Atualiza os marcadores de texto dos botões
  valTensao.innerText = V_in;
  valPrimaria.innerText = N1;
  valSecundaria.innerText = N2;
  valDistancia.innerText = distancia;

  // A MÁGICA DA ARQUITETURA MODULAR ACONTECE AQUI:
  // Chamamos o "Backend" (physics.js) para calcular tudo para nós
  const resultados = FísicaTesla.simular(V_in, N1, N2, distancia);

  // Atualiza o painel de métricas matemáticas com os resultados
  outTensao.innerText = Math.round(resultados.tensaoSaida);
  outFreq.innerText = Math.round(resultados.frequenciaRessonancia);
  outCampo.innerText = Math.round(resultados.intensidadeCampo);

  // Animação 1: Movimenta a lâmpada
  const posicaoX = 170 + distancia * 3.5;
  uiLampada.style.left = posicaoX + "px";

  // Animação 2: Efeito de plasma/ionização da lâmpada via CSS
  if (resultados.intensidadeCampo > 5) {
    uiLampada.style.backgroundColor = `rgba(255, 255, 255, ${resultados.intensidadeCampo / 100})`;
    uiLampada.style.boxShadow = `0 0 ${resultados.intensidadeCampo}px ${resultados.intensidadeCampo / 2}px rgba(0, 210, 255, 0.8)`;
  } else {
    uiLampada.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
    uiLampada.style.boxShadow = "none";
  }

  // Animação 3: Altura da bobina primária
  uiPrimaria.style.height = N1 * 12 + "px";
}

// 3. INSTALANDO OS SENSORES (Event Listeners)
inTensao.addEventListener("input", atualizarPainel);
inPrimaria.addEventListener("input", atualizarPainel);
inSecundaria.addEventListener("input", atualizarPainel);
inDistancia.addEventListener("input", atualizarPainel);

// Dá a primeira "partida" na simulação
atualizarPainel();
