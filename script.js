console.log("Terminal Iniciado");

function gerarPalavra() {

    let letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let palavra = "";

    for (let i = 0; i < 9; i++) {

        let indice =Math.floor(Math.random() * letras.length);

        let letraEscolhida = letras[indice];

        palavra = palavra + letraEscolhida;
    }

    console.log(palavra);
}

gerarPalavra();

