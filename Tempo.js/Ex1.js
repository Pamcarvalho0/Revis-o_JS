// Exercício 1
console.log ("---------- Exercício 1 ----------");
let s = 3670
let h = 3600
let m = 60 


let rest = s %  h;
let hora = (s - rest)/h;
let seg = (rest % 60);
let minuto = (rest - seg )/m;

console.log (hora, "hora");
console.log (minuto, "minutos");
console.log (seg, "segundos");
// vv
