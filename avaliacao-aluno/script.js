/* ============================================================================
   AVALIAÇÃO — LÓGICA DE PROGRAMAÇÃO
   Tema: encontrar elementos do HTML pelo JavaScript (DOM), conversar com o
         console e aplicar o conceito de FUNÇÃO.

   ----------------------------------------------------------------------------
   COMO FUNCIONA ESTA PROVA
   ----------------------------------------------------------------------------
   O index.html é uma página pronta. Ela tem "etiquetas" (id e class) coladas
   em cada pedaço. Seu trabalho é usar o JavaScript para:
       encontrar esses pedaços  →  ler o que há neles  →  mudar o que aparece.

   Pense assim: o HTML é um armário com gavetas etiquetadas.
   O JavaScript é a sua mão. O id é a etiqueta de UMA gaveta específica.
   A class é a etiqueta que VÁRIAS gavetas compartilham.

   ----------------------------------------------------------------------------
   REGRAS
   ----------------------------------------------------------------------------
   1. Você só pode editar ESTE arquivo (script.js).
   2. Não altere index.html, style.css nem validador.js.
   3. Escreva o seu código LOGO ABAIXO de cada comentário "SUA RESPOSTA".
      Tudo que está entre barra-asterisco é comentário: o computador ignora.
   4. Salve o arquivo (Ctrl + S) e recarregue a página (F5). O painel da
      direita corrige sozinho e mostra a nota de 0 a 10.
   5. O que você imprimir com console.log aparece em dois lugares: no bloco
      preto no fim da página e no console do navegador (F12 → Console).
   6. Escreva o código "solto" neste arquivo. NÃO coloque tudo dentro de
      document.addEventListener("DOMContentLoaded", ...) — as suas funções
      ficariam escondidas e o corretor não conseguiria encontrá-las.

   ----------------------------------------------------------------------------
   VALOR: 8 tarefas × 1,25 ponto = 10,0
   ----------------------------------------------------------------------------

   ORDEM SUGERIDA: faça na sequência. As tarefas 6 e 7 dependem de funções
   criadas nas tarefas 5 e 7. O painel marca em laranja qual é a próxima.
   ============================================================================ */


/* ============================================================================
   TAREFA 1 — Fazer o script "falar"                                (1,25 pt)
   ============================================================================
   OBJETIVO
   Provar que este arquivo está mesmo ligado à página.

   CONCEITO
   console.log() é a forma de o programa mostrar informação para quem está
   programando. Não aparece para o usuário comum: aparece no console.
   É a ferramenta que você vai usar o tempo todo para descobrir o que o seu
   código está fazendo de verdade.

   EXEMPLO (de outro assunto, para você se guiar):
       console.log("Bom dia");
       console.log(2 + 2);        // imprime 4

   O QUE FAZER
   Imprima no console exatamente esta mensagem:

       Iniciando avaliacao

   ERRO COMUM
   Esquecer as aspas. Sem aspas, o JavaScript acha que Iniciando é o nome de
   uma variável que não existe e o programa quebra.
============================================================================ */

// SUA RESPOSTA (tarefa 1):
console.log("Iniciando avaliação");



/* ============================================================================
   TAREFA 2 — Encontrar um elemento pelo id e LER o conteúdo dele    (1,25 pt)
   ============================================================================
   OBJETIVO
   Pegar um pedaço da página e descobrir qual texto está escrito nele.

   CONCEITO
   document.getElementById("...") procura na página o único elemento que tem
   aquele id e devolve o elemento inteiro. Guardar esse elemento em uma
   variável evita ter que procurá-lo de novo a cada linha.
   Já a propriedade .textContent é o TEXTO que está dentro do elemento.

       elemento         → a gaveta inteira
       elemento.textContent → o que está guardado dentro da gaveta

   EXEMPLO (de outro assunto, para você se guiar):
       var rodape = document.getElementById("aviso-legal");
       console.log(rodape.textContent);

   O QUE FAZER
   a) Olhe o topo da página: o <h1> tem o id "titulo-principal".
   b) Crie uma variável chamada tituloPrincipal e guarde nela esse elemento.
   c) Imprima no console SOMENTE O TEXTO dele.

   ERRO COMUM
   Imprimir console.log(tituloPrincipal) sem o .textContent. Isso mostra o
   elemento inteiro (com as tags) e a tarefa não é considerada correta.
============================================================================ */

// SUA RESPOSTA (tarefa 2):
let rodape = document.getElementById("titulo-principal");
console.log(rodape.textContent);





/* ============================================================================
   TAREFA 3 — Escrever na página a partir do JavaScript              (1,25 pt)
   ============================================================================
   OBJETIVO
   Fazer o texto da tela mudar sozinho quando a página abre.

   CONCEITO
   O .textContent funciona nos dois sentidos, como uma gaveta:
       ler    →  var x = elemento.textContent;
       gravar →  elemento.textContent = "outro texto";
   Quando você grava, a tela muda na hora. É isso que "manipular o DOM"
   significa na prática.

   EXEMPLO (de outro assunto, para você se guiar):
       var alerta = document.getElementById("aviso-de-estoque");
       alerta.textContent = "Produto esgotado";

   O QUE FAZER
   O parágrafo de id "mensagem" hoje diz "Aguardando o script...".
   Troque o texto dele para exatamente:

       DOM conectado com sucesso

   ERRO COMUM
   Escrever document.getElementById("mensagem") = "..." — isso não funciona.
   Você precisa dizer QUAL PARTE do elemento vai mudar: o .textContent.
============================================================================ */

// SUA RESPOSTA (tarefa 3):
let aviso = document.getElementById("mensagem");
aviso.textContent = "DOM conectado com sucesso";



/* ============================================================================
   TAREFA 4 — Trabalhar com CLASSE: vários elementos de uma vez      (1,25 pt)
   ============================================================================
   OBJETIVO
   Aplicar a mesma ação em três elementos sem repetir o código três vezes.

   CONCEITO
   Um id é único; uma class pode se repetir. Por isso:
       document.getElementById(".....")     → devolve UM elemento
       document.querySelectorAll(".classe") → devolve uma LISTA de elementos
   Repare no ponto antes do nome da classe. A lista tem .length (quantos são)
   e é percorrida com um laço, do primeiro ao último.

   Para acrescentar uma classe a um elemento (sem apagar as que ele já tem):
       elemento.classList.add("nome-da-classe");

   EXEMPLO (de outro assunto, para você se guiar):
       var produtos = document.querySelectorAll(".produto");
       console.log(produtos.length);
       for (var i = 0; i < produtos.length; i++) {
         produtos[i].classList.add("promocao");
       }

   O QUE FAZER
   Na página existem 3 <div> com a classe "cartao".
   a) Crie a variável cartoes e guarde nela todos esses elementos.
   b) Imprima no console quantos cartões foram encontrados.
   c) Percorra a lista com um laço e adicione a classe "destaque" em CADA um.

   COMO SABER SE DEU CERTO
   Os três cartões ficam amarelos na tela.

   ERRO COMUM
   Escrever cartoes.classList.add("destaque") direto na lista. A lista não tem
   classe: quem tem classe é cada elemento de dentro dela.
============================================================================ */

// SUA RESPOSTA (tarefa 4):
let cartao = document.querySelectorAll(".cartao");
console.log(cartao.length);
for (var i = 0; i < cartao.length; i++) {
    cartao[i].classList.add("destaque");
}




/* ============================================================================
   TAREFA 5 — Criar uma FUNÇÃO que devolve um valor                  (1,25 pt)
   ============================================================================
   OBJETIVO
   Escrever um pedaço de código com nome, que recebe informação e devolve
   um resultado.

   CONCEITO
   Uma função é uma máquina: entra alguma coisa (os parâmetros), sai outra
   (o return). Enquanto ninguém chama a função pelo nome, ela não roda.

       function nome(entrada1, entrada2) {
         return resultado;
       }

   return e console.log NÃO são a mesma coisa:
       console.log → mostra na tela do console e acaba ali
       return      → DEVOLVE o valor para quem chamou, e esse valor pode ser
                     guardado em variável, somado, escrito na página...

   EXEMPLO (de outro assunto, para você se guiar):
       function dobro(numero) {
         return numero * 2;
       }
       var resultado = dobro(4);   // resultado agora vale 8

   O QUE FAZER
   Declare uma função chamada somar que receba dois parâmetros (a e b) e
   RETORNE a soma dos dois.

   ATENÇÃO
   Use a palavra function para declarar (não use arrow function aqui), assim
   o corretor consegue encontrar a sua função.

   ERRO COMUM
   Trocar o return por console.log. A função até imprime o número, mas devolve
   undefined — e a tarefa 6, que depende dela, não terá o que mostrar.
============================================================================ */

// SUA RESPOSTA (tarefa 5):
function somar(a, b) {
    return a + b;
}

/* ============================================================================
   TAREFA 6 — Usar o retorno da função dentro da página              (1,25 pt)
   ============================================================================
   OBJETIVO
   Juntar as duas coisas que você já sabe: chamar uma função e escrever no DOM.

   CONCEITO
   Quando você escreve somar(7, 5), o JavaScript executa a função e o resultado
   toma o lugar da chamada. É como se, depois de rodar, a expressão virasse o
   número 12. Por isso ela pode ir direto no textContent.

   EXEMPLO (de outro assunto, para você se guiar):
       var caixaTotal = document.getElementById("total-do-carrinho");
       caixaTotal.textContent = dobro(9);   // a tela mostra 18

   O QUE FAZER
   O <span> de id "resultado-soma" hoje mostra "?".
   Chame a sua função somar com os números 7 e 5 e coloque o resultado
   dentro desse span.

   ERRO COMUM (e é o que mais tira nota aqui)
   Escrever o 12 na mão. O número precisa vir da chamada somar(7, 5) — o
   professor confere o seu código, não só a tela.
============================================================================ */

// SUA RESPOSTA (tarefa 6):
let elementoResultado = document.getElementById("resultado-soma");
elementoResultado.textContent = somar(7, 5);
/* ============================================================================
   TAREFA 7 — Função com parâmetro + reagir a um clique              (1,25 pt)
   ============================================================================
   OBJETIVO
   Fazer a página responder a uma ação do usuário.

   CONCEITO
   Até agora tudo rodou uma vez, quando a página abriu. Um EVENTO é diferente:
   o código fica guardado esperando acontecer alguma coisa.

       botao.addEventListener("click", function () {
         // este trecho só roda quando alguém clicar
       });

   Para ler o que a pessoa digitou em uma caixa de texto usa-se .value
   (e não .textContent — campos de formulário são a exceção):

       var texto = campo.value;

   EXEMPLO (de outro assunto, para você se guiar):
       function emMaiuscula(palavra) {
         return palavra.toUpperCase();
       }
       botaoExemplo.addEventListener("click", function () {
         saidaExemplo.textContent = emMaiuscula(campoExemplo.value);
       });

   ELEMENTOS DESTA TAREFA
       id="campo-nome"      → a caixa de texto
       id="btn-acao"        → o botão
       id="saida-saudacao"  → o parágrafo onde a resposta deve aparecer

   O QUE FAZER
   a) Declare uma função chamada saudacao que receba um parâmetro nome e
      RETORNE a frase no formato exato:

          Ola, Maria!

      Ou seja: a palavra "Ola, " + o nome recebido + "!".
      Se receber "Joao", ela deve devolver "Ola, Joao!".
      O nome NÃO pode estar fixo dentro da função — ele chega pelo parâmetro.

   b) Faça o botão, ao ser clicado, ler o que está em #campo-nome, passar esse
      valor para a função saudacao e escrever o retorno em #saida-saudacao.

   ATENÇÃO
   Use a palavra function para declarar saudacao.

   ERRO COMUM
   Escrever botao.addEventListener("click", saudacao()) — com os parênteses a
   função roda na hora, e não no clique. O que vai dentro do addEventListener
   é a função (ou uma função anônima), sem executá-la.
============================================================================ */

// SUA RESPOSTA (tarefa 7)
// SUA RESPOSTA (tarefa 7)

function saudacao(nome) {
  return "Ola, " + nome + "!";
}

var campoNome = document.querySelector("#campo-nome");
var btnAcao = document.querySelector("#btn-acao");
var saidaSaudacao = document.querySelector("#saida-saudacao");

btnAcao.addEventListener("click", function () {
  saidaSaudacao.textContent = saudacao(campoNome.value);
});



/* ============================================================================
   TAREFA 8 — Percorrer uma coleção de elementos                     (1,25 pt)
   ============================================================================
   OBJETIVO
   Fechar o raciocínio da tarefa 4: selecionar vários, percorrer e ler cada um.

   CONCEITO
   O laço visita a lista de posição em posição. A variável i é só um contador:
   começa em 0 (a primeira posição), vai até a última e, a cada volta, itens[i]
   é um elemento diferente.

   EXEMPLO (de outro assunto, para você se guiar):
       var linhas = document.querySelectorAll(".linha-da-tabela");
       for (var i = 0; i < linhas.length; i++) {
         console.log(linhas[i].textContent);
       }

   O QUE FAZER
   A <ul> de id "lista" tem 4 <li> com a classe "item".
   Selecione todos e, com um laço, imprima no console o TEXTO de cada um.

   RESULTADO ESPERADO NO CONSOLE (4 linhas):
       Variavel
       Condicional
       Laco
       Funcao

   ERRO COMUM
   Começar o laço em 1 ou escrever i <= linhas.length. No primeiro caso você
   pula o primeiro item; no segundo, sobra uma volta e o resultado é undefined.
============================================================================ */

// SUA RESPOSTA (tarefa 8):
var itens = document.querySelectorAll("#lista .item");
for (var i = 0; i < itens.length; i++) {
    console.log(itens[i].textContent);
}

/* ============================================================================
   FIM DA AVALIAÇÃO

   Antes de entregar, confira no painel da direita:
   - as 8 tarefas estão verdes?
   - a nota está em 10,0?
   - o seu nome está preenchido no campo do painel?

   Se alguma tarefa continuar laranja, leia a linha cinza embaixo do título
   dela: o corretor diz o que encontrou na sua página.
   ============================================================================ */
