// Para mudar nomes, brindes ou regras, edite só este arquivo.
// A cartela depende da posição do nome na lista: não mude a ordem durante o jogo.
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

// Gera sempre a mesma cartela para a mesma pessoa e rodada, em qualquer aparelho
function aleatorio(a) {
  return () => {
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function cartela(rodada, pessoa) {
  const f = aleatorio(2026000 + rodada*100 + pessoa + 1), c = [];
  for (let col = 0; col < 5; col++) {
    const urna = [...Array(15)].map((_, i) => col*15 + i + 1), n = [];
    while (n.length < 5) n.push(urna.splice(Math.floor(f()*urna.length), 1)[0]);
    n.sort((a, b) => a - b).forEach((v, linha) => c[linha*5 + col] = v);
  }
  c[12] = 0; // centro livre
  return c;
}
function ganhou(rodada, pessoa, numeros) {
  const c = cartela(rodada, pessoa);
  return RODADAS[rodada].vence.some(p => p.every(i => !c[i] || numeros.includes(c[i])));
}
const letra = n => "BINGO"[Math.floor((n - 1)/15)];
function sortear(jaSairam) {
  const resta = [...Array(75)].map((_, i) => i + 1).filter(n => !jaSairam.includes(n));
  return resta[Math.floor(Math.random()*resta.length)];
}
