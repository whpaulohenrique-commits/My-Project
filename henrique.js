const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>O</h1>');
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


//const
const nome = "Henrique";
const sobrenome = "Santos";
const sexo = "Masculino";
const altura = 1.90;
const gostarFutebol = true;
const gostarComprarPao = false;

//Let
let idade = 15;
idade = 16;

//array
const jogadoresPreferidosFutebol = ["1º Ronaldo Fenômeno", " 2º Pelé", " 3º Cristiano Ronaldo", " 4º Kaká", " 5º Roberto Carlos",  " 6º Ronaldinho Gaúcho", " 7º Rivelino", " 8º Son", " 9º Ibrahmovic", " 10º Messi", " 11º Sidney"];


//Printar na Tela
console.log("=== INFORMAÇÕES BÁSICAS DE HENRIQUE ===");
console.log("Nome:", nome);
console.log("Sobrenome:", sobrenome);
console.log("Altura:", altura, "m");
console.log("Sexo:", sexo);
console.log("Ele gosta de futebol?", gostarFutebol);
console.log("Ele gosta de comprar pão?", gostarComprarPao);


console.log("\n=== JOGADORES DE FUTEBOL PREFERIDOS DE HENRIQUE ===");

//for
for (let i = 0; i < jogadoresPreferidosFutebol.length; i++) {
    console.log(jogadoresPreferidosFutebol[i]);
}
