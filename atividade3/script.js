// Operadores lógicos: && (E), || (OU), ! (NÃO)

let idade = 25;
let temCarteira = false;

console.log("idade >= 18 && temCarteira →", idade >= 18 && temCarteira);
// true && false = false  (com &&, as DUAS partes precisam ser verdadeiras)

console.log("idade >= 18 || temCarteira →", idade >= 18 || temCarteira);
// true || false = true   (com ||, basta UMA parte ser verdadeira)

console.log("!temCarteira →", !temCarteira);
// !false = true          (o ! inverte o valor)

console.log("idade >= 18 && !temCarteira →", idade >= 18 && !temCarteira);
// true && true = true
