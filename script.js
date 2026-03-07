console.log("Terminal Iniciado");

function gerarPalavra() {

    let letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let palavra = "";

    for (let i = 0; i < 9; i++) {

        let indice = Math.floor(Math.random() * letras.length);

        let letraEscolhida = letras[indice];

        palavra = palavra + letraEscolhida;
    }

    return palavra;
}

let palavras = [];

for (let i = 0; i < 10; i++) {

    let novaPalavra = gerarPalavra();
    palavras.push(novaPalavra);

        }
        palavras.forEach(function(palavra){
            console.log(palavra);
        });



