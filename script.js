async function Terminal() {

const url = "https://api.api-ninjas.com/v1/randomword";

const response = await fetch(url, {
  headers: {
    "X-Api-Key": "zzkpM3hm3mvGSUAXlgLcxwvMGb6mDCqp7rg2Pizr"
  }
});

const data = await response.json();

const palavra = data.word;

const lista = document.getElementById("lista-palavras");

const p = document.createElement("div");
p.textContent = palavra.toUpperCase();

lista.appendChild(p);

}

setInterval(Terminal, 2000);


/*async function Terminal() {
    
const url = 'https://api.api-ninjas.com/v2/randomword';
const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'zzkpM3hm3mvGSUAXlgLcxwvMGb6mDCqp7rg2Pizr',
        'x-rapidapi-host': 'api.api-ninjas.com'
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
setInterval(Terminal,5000)*/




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





