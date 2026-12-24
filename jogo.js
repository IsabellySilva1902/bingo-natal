// Para mudar nomes, brindes ou regras, edite só este arquivo.
// Não mude a ordem dos nomes durante o jogo: a conferência depende dela.
const NOMES = ["Ivanilda","Claudio","Isabelly","Manu","Elysson","Matheus","Eduardo","Emanoel","Iza","Alaiza","Alan Victor","Heloiza"];

const LINHAS = [];
for (let i = 0; i < 5; i++) {
  LINHAS.push([0,1,2,3,4].map(j => i*5 + j));
  LINHAS.push([0,1,2,3,4].map(j => j*5 + i));
}
LINHAS.push([0,6,12,18,24], [4,8,12,16,20]);
const X = [0,4,6,8,12,16,18,20,24], CANTOS = [0,4,12,20,24], CHEIA = [...Array(25).keys()];

const RODADAS = [
  { brinde: "Kit hidratante e sabonete Natura", regra: "uma linha completa (horizontal, vertical ou diagonal)", desenho: [10,11,12,13,14], vence: LINHAS },
  { brinde: "Cesta Cacau Show", regra: "os 4 cantos e o centro", desenho: CANTOS, vence: [CANTOS] },
  { brinde: "Vale 1 Delícia da Videira", regra: "um X (as duas diagonais)", desenho: X, vence: [X] },
  { brinde: "Cesta Cacau Show", regra: "cartela cheia", desenho: CHEIA, vence: [CHEIA] }
];

// Cada toque no nome sorteia um código de 4 números. Nome + código + rodada formam a cartela,
// e é assim que o sorteador consegue conferir sem internet.
const novoCodigo = () => 1000 + Math.floor(Math.random()*9000);
function aleatorio(a) {
  return () => {
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function cartela(rodada, pessoa, codigo) {
  const f = aleatorio(codigo*1000 + rodada*100 + pessoa + 1), c = [];
  for (let col = 0; col < 5; col++) {
    const urna = [...Array(15)].map((_, i) => col*15 + i + 1), n = [];
    while (n.length < 5) n.push(urna.splice(Math.floor(f()*urna.length), 1)[0]);
    n.sort((a, b) => a - b).forEach((v, linha) => c[linha*5 + col] = v);
  }
  c[12] = 0; // centro livre
  return c;
}
function ganhou(rodada, pessoa, codigo, numeros) {
  const c = cartela(rodada, pessoa, codigo);
  return RODADAS[rodada].vence.some(p => p.every(i => !c[i] || numeros.includes(c[i])));
}
const letra = n => "BINGO"[Math.floor((n - 1)/15)];
function sortear(jaSairam) {
  const resta = [...Array(75)].map((_, i) => i + 1).filter(n => !jaSairam.includes(n));
  return resta[Math.floor(Math.random()*resta.length)];
}
