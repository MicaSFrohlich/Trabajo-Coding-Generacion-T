//EJERCICIO 1
console.log('EJERCICIO 1')
function evaluar(nota){
    if(nota>0 && nota<2){
        console.log('Muy mal!');
    }else if(nota>=2 && nota<5){
        console.log('Mal!');
    }else if(nota>=5 && nota<6){
        console.log('Tan cerca pero tan lejos!');
    }else if(nota>=6 && nota<8){
        console.log('Bien!');
    }else if(nota>=8 && nota<=10){
        console.log('Muy bien!!');
    }else{
        console.log('Número inválido!');
    }

}

let num = prompt('Ingresá la nota que te sacaste!');
if(num<1||num>10){
    console.log('Número inválido!');
    while(num<1||num>10){
        num = prompt('Ingresá la nota que te sacaste nuevamente !!');
    }
}
let nota= parseInt(num);
evaluar(nota);

//EJERCICIO 2
console.log('EJERCICIO 2')
function biggest(num1,num2,palabra){
    if(num1>num2){
        console.log("El mayor es: ",num1);
    }else if(num1<num2){
        console.log("El mayor es: ",num2);
    }else if(num1===num2){
        console.log(palabra[0] + palabra[palabra.length-1]);
    }

}

let nume1 = prompt('Ingresá el primer numero');
let nume2 = prompt('Ingresá el segundo número');
let palabra = prompt('Ingresá una palabra');

let num1= parseInt(nume1);
let num2= parseInt(nume2);
biggest(num1,num2,palabra);


//EJERCICIO 3
console.log('EJERCICIO 3');
function mostrarFrutas(respuesta) {
    const soloFrutas = respuesta.filter(tipo => tipo.fruta);
    const nombres = soloFrutas.map(tipo => tipo.fruta);
  return { nombres };
}

let frutasYVerduras =[{fruta:"banana"},{verdura:"apio"},{fruta:"manzana"},{fruta:"frutilla"},{verdura:"zanahoria"},{fruta:"kiwi"},{fruta:"sandia"},{fruta:"melon"},{verdura:"repollo"},{fruta:"mango"}]
const respuesta = mostrarFrutas(frutasYVerduras);
console.log(respuesta);

//EJERCICIO 4
console.log('EJERCICIO 4')
let unidades = [6, 9, 3, 2];
let gaseosas = ["cocacola", "sprite", "fanta", "seven up"];

//armo el objeto
let gaseosasEnStock = {};
for (let i = 0; i < gaseosas.length; i++) {
    gaseosasEnStock[gaseosas[i]] = unidades[i];
}

//funcion

function dispenserGaseosas(bebida){
    if (gaseosasEnStock[bebida] > 0) {
      console.log(`Hay ${gaseosasEnStock[bebida]} unidad(es) de ${bebida}!!!! `);
    } else if(gaseosasEnStock[bebida] < 0) {
      console.log(`La ${bebida} está agotada! `);
    }else {
      console.log(` No tenemos ${bebida} en el menu.`);
    }
}

let bebida=prompt('Ingresa la bebida que quieras en minúsculas: (cocacola, sprite, fanta o seven up)')
dispenserGaseosas(bebida)

//EJERCICIO 5
console.log('EJERCICIO 5')
let personas = [
    {nombre:"Micaela", edad:18},
    {nombre:"Pepe", edad:46},
    {nombre:"Federico", edad:11},
    {nombre:"Dylan", edad:19},
    {nombre:"Oriana", edad:17},
    {nombre:"Elsa", edad:105}
];

function Año(personas){
    const añoActual= new Date().getFullYear();

    return personas.map(persona => ({
        ...persona,nacimiento:añoActual-persona.edad
    }))
}

console.log(Año(personas))

//aclaracion
console.log('Ahora probá desplegar la respuesta que está en los arrays del ejercicio 3 y 5')