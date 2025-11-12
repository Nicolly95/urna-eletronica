
//variáveis de controle de interface
let intencaoVoto = document.querySelector(".d-1-1 span");
let cargo = document.querySelector(".d-1-2 span");
let descricao = document.querySelector(".d-1-4");
let aviso = document.querySelector(".d-2");
let lateral = document.querySelector(".d-1-right");
let numeros = document.querySelector(".d-1-3");


//variáveis de controle de ambiente
let etapaAtual = 0;
let numerosPreenchidos = "";    //este carregará a sequencia dos numeros digitados para os candidatos
let votoBranco = false;
let votos = [];


function start() {

    let etapa = etapas[etapaAtual];  //carrega o objeto atual do array externo 'etapas'
    let numeroHtml = "";
    numerosPreenchidos = "";    //zera a sequencia de numeros
    votoBrancobranco = false;

    for(let i = 0; i < etapa.numeros; i++) {
        if(i === 0) {       //quando estiver no primeiro elemento, adicionar o pisca
            numeroHtml += '<div class="numero pisca"></div>';
        } else {
            numeroHtml += '<div class="numero"></div>';
        }        
    }

    intencaoVoto.style.display = "none";
    cargo.innerHTML = etapa.titulo;  //coloca o título do array externo dentro de 'cargo'
    descricao.innerHTML = "";
    aviso.style.display = "none";
    lateral.innerHTML = "";
    numeros.innerHTML = numeroHtml;

}
function atualizaInterface() {
    let etapa = etapas[etapaAtual];      //carrega o objeto atual do array externo 'etapas'
    let candidato = etapa.candidatos.filter((item) => {
        if(item.numero === numerosPreenchidos) {    //retorna se há um candidato com os numeros preenchidos
            return true;
        } else {
            return false;
        }
    });
    if(candidato.length > 0) {
        candidato = candidato[0];
        intencaoVoto.style.display = "block";
        descricao.innerHTML = `Nome: ${candidato.nome}<br/> Partido: ${candidato.partido}`;
        aviso.style.display = "block";

        let fotosHtml = "";        
        for(let i in candidato.fotos) {
            if(candidato.fotos[i].small) {
                fotosHtml += `<div class="d-1-image small">
                            <img src="images/${candidato.fotos[i].url}" alt="" />
                            ${candidato.fotos[i].legenda}
                            </div>`;
            } else {
                fotosHtml += `<div class="d-1-image">
                            <img src="images/${candidato.fotos[i].url}" alt="" />
                            ${candidato.fotos[i].legenda}
                            </div>`;
            }
            
        }
        lateral.innerHTML = fotosHtml;

    } else {
        intencaoVoto.style.display = "block";
        aviso.style.display = "block";
        descricao.innerHTML = `<div class="aviso--grande pisca">VOTO NULO</div>`;

    }

    console.log("Candidato: " + candidato);
}

function clicou(n) {
    let numeroAtual = document.querySelector(".numero.pisca");
    if(numeroAtual !== null) {      //se houver um bloco piscando, poderá ser preenchido por um numero
        numeroAtual.innerHTML = n;
        numerosPreenchidos = `${numerosPreenchidos}${n}`;
        console.log(numerosPreenchidos);

        numeroAtual.classList.remove("pisca");                       //remove o pisca do elemento atual
        if(numeroAtual.nextElementSibling !== null )   {                 //se existe o proximo elemento 
            numeroAtual.nextElementSibling.classList.add("pisca"); //coloca o pisca no priximo elemento 
        } else {
            atualizaInterface();                   //se chegou no último elemento, atualiza a interface
        }
    }
}
function branco() {
    numerosPreenchidos = "";
    lateral.innerHTML = "";
    votoBranco = true;
    intencaoVoto.style.display = "block";
    aviso.style.display = "block";
    numeros.innerHTML = "";
    descricao.innerHTML = `<div class="aviso--grande pisca">VOTO EM BRANCO</div>`;    
}
function corrige() {
    start();
}
function confirma() {
    let etapa = etapas[etapaAtual];   

    let votoConfirmado = false;

    if(votoBranco === true) {
        votoConfirmado = true;
        votos.push({
            etapa: etapas[etapaAtual].titulo,
            voto: "Branco"
        });
    } else if(numerosPreenchidos.length === etapa.numeros) {    //se preencheu 5 dígitos

        //procura em etapa o item no qual seu 'numero' seja ao 'numerosPreenchidos' 
        let candidato = etapa.candidatos.find((item) => item.numero === numerosPreenchidos);
        votoConfirmado = true;

        if(candidato) {
            votos.push({
                etapa: etapas[etapaAtual].titulo,
                voto: numerosPreenchidos
            });
        } else {
            console.log("Candidato inexistente - VOTO NULO.");
        }        
    } else {
        console.log("Numero incorreto, clicar em CORRIGIR");
    }

    if(votoConfirmado) {
        etapaAtual++;
        if(etapas[etapaAtual] !== undefined) {
            start();
        } else {
            document.querySelector(".tela").innerHTML = `<div class="aviso--gigante pisca">FIM</div>`;
            console.log(votos);
        }
    }
}

start();



























































