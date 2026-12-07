// Operadores lógicos com parênteses

let idade = 17;
let temCarteira = false;
let comPais = true;

console.log("idade >= 18 && temCarteira →", idade >= 18 && temCarteira);
// false && false = false

console.log("idade >= 18 || comPais →", idade >= 18 || comPais);
// false || true = true

console.log("!temCarteira →", !temCarteira);
// !false = true

console.log("idade >= 18 && (temCarteira || comPais) →", idade >= 18 && (temCarteira || comPais));
// Primeiro os parênteses: (false || true) = true
// Depois: false && true = false

// Dicas:
// - Use === em vez de == (mais seguro)
// - Use !== em vez de != (mais seguro)
// - Use parênteses para deixar claro
// - Teste cada operação separadamente
// - console.log() é seu amigo!
