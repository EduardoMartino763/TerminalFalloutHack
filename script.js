async function Terminal() {
    
const url = 'https://palavras-aleatorias.p.rapidapi.com/words/5/2';
const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': '8fd852c5a6mshc098223d4de84b4p173792jsn26359bcae877',
        'x-rapidapi-host': 'palavras-aleatorias.p.rapidapi.com'
    }
};

try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
} catch (error) {
    console.error(error);
}
}
setInterval(Terminal,5000)




/*console.log("Terminal Iniciado");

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

let terminal = document.getElementById("terminal");

setInterval(function(){
    let novaPalavra = gerarPalavra();
    terminal.innerHTML += "> " + novaPalavra + "<br>";
}, 700)*/





