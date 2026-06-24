/* Variáveis
Variáveis são "recipientes" onde podemos armazenar informações que podem variar, ou seja, podem ter qualquer tipo de valor.

No JavaScript temos 3 palavras-chaves para declarar variáveis:

-> var -- pode ser redeclarada, contudo para o navegador o que será valido apenas a ultima declaração, também detacasse que essa forma de declarar variáveis funciona como coringa, podendo declarar tanto letras como números, porém essa prática de declarar var como coringa do código não é recomendada.
-> let -- torna a variavel única, ela não pode ser redeclarada (erro).Hoje é o mais comumente usado
-> const -- significa constante (não pode mudar) é a mais restrita de todos 
variaveis não podem começar com números e nem ter espaços entre o nome da variável
as variáveis também não podem ser paçavras chave
*/


//DECLARAÇÃO DE VARIÁVEIS
var pote = "Bombom";
var a,b,b;
var nome,sobrenome,nomeCompleto;
// ATRIBUIÇÃO DE VALORES
a = 2;
b = 3;
c = (a+b);
nome = "João Pedro";
sobrenome = "Pereira";
//recurso da concatenação -- Concatenar: Juntar Informações
nomeCompleto = nome + " " + sobrenome;
document.getElementById('texto').innerHTML = nomeCompleto
//alert (pote);
//alert(c);
