var nome = prompt('Qual o seu nome?');
document.write(`Olá, ${nome}! Seu nome tem ${nome.length} letras.<br>`);
document.write(`seu nome em letras maiúsculas fica ${nome.toUpperCase()}<br>`);
document.write(`seu nome em letras minúsculas fica ${nome.toLowerCase()}`);

var n1 = 1545.5;
n1.toFixed(2);
n1.toFixed(2).replace('.', ','); //troca um pelo outro
n1.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'}); //formata no padrão monetário de cada país
n1.toLocaleString('pt-BR', {style: 'currency', currency: 'USD'});
n1.toLocaleString('pt-BR', {style: 'currency', currency: 'EUR'});

