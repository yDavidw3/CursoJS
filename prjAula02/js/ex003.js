 //O .prompt recebe valor string, alterando valor na soma
 //Para a soma funcionar é preciso fazer a conversão com o comando Number.parseInt(n) - para Int - ou Number.parseFloat(n), para números com casas decimais
 //O comando Number(n) já faz aconversão automática, sem a necessidade de ficar mudando a todo momento
 //Para converter de número para String, usa-se o comando String(n) ou n.toString(), sendo "n" uma variável
var n1 = Number(prompt('Digite um número:'));
var n2 = Number(prompt('Digite outro número'));
var s = n1 + n2;
//Template String te permite interpolar váriaveis com texto sem precisar concatenar todo momento
alert(`A soma entre ${n1} e ${n2} resulta em ${s}`)
