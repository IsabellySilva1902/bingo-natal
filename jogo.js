// Para mudar nomes, brindes ou regras, edite só este arquivo.
// Não mude a ordem dos nomes durante o jogo: a conferência depende dela.
const NOMES = ["Ivanilda","Claudio","Isabelly","Manu","Elysson","Matheus","Eduardo","Emanoel","Iza","Alaiza","Alan Victor","Heloiza"];

const LINHAS = [];
for (let i = 0; i < 5; i++) {
  LINHAS.push([0,1,2,3,4].map(j => i*5 + j));
  LINHAS.push([0,1,2,3,4].map(j => j*5 + i));
}
const X = [0,4,6,8,12,16,18,20,24], CHEIA = [...Array(25).keys()];
const DEITADA = [10,11,12,13,14], EM_PE = [2,7,12,17,22];

const DUAS = LINHAS.flatMap((a, i) => LINHAS.slice(i + 1).map(b => [...a, ...b]));
const DUAS_DEITADAS = [5,6,7,8,9,15,16,17,18,19], DUAS_EM_PE = [1,6,11,16,21,3,8,13,18,23], UMA_DE_CADA = [...DEITADA, ...EM_PE];

// descansa: true = quem já ganhou um brinde antes não joga esta rodada
const RODADAS = [
  { brinde: "Panetone Bauducco", regra: "uma linha completa, horizontal ou vertical", desenhos: [DEITADA, EM_PE], vence: LINHAS },
  { brinde: "Kit hidratante e sabonete Natura", regra: "duas linhas completas: deitadas, em pé ou uma de cada", desenhos: [DUAS_DEITADAS, DUAS_EM_PE, UMA_DE_CADA], vence: DUAS, descansa: true },
  { brinde: "Vale Delícia da Videira", regra: "um X (as duas diagonais)", desenhos: [X], vence: [X], descansa: true },
  { brinde: "Cesta da Cacau Show", regra: "cartela cheia", desenhos: [CHEIA], vence: [CHEIA] }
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
    const urna = [...Array(15)].map((_, i) => col*15 + i + 1);
    // Sem ordenar: em ordem crescente, o centro livre tiraria sempre o número do meio e o X teria mais empates
    for (let linha = 0; linha < 5; linha++) c[linha*5 + col] = urna.splice(Math.floor(f()*urna.length), 1)[0];
  }
  c[12] = 0; // centro livre
  return c;
}
function ganhou(rodada, pessoa, codigo, numeros) {
  const c = cartela(rodada, pessoa, codigo);
  return RODADAS[rodada].vence.some(p => p.every(i => !c[i] || numeros.includes(c[i])));
}
const letra = n => "BINGO"[Math.floor((n - 1)/15)];
// Letras escritas como se fala: "O" sozinho seria lido como artigo, com som de "u"
// "letra" vem antes para o começo do áudio não cortar as letras curtas, como o "i"
const falar = n => "letra " + ({ B: "bê", I: "i", N: "ene", G: "gê", O: "ó" })[letra(n)];
// Velocidade da voz: 1 é o normal; menor é mais lento
const VOZ_LETRA = 0.7, VOZ_NUMERO = 0.8;
function sortear(jaSairam) {
  const resta = [...Array(75)].map((_, i) => i + 1).filter(n => !jaSairam.includes(n));
  return resta[Math.floor(Math.random()*resta.length)];
}
