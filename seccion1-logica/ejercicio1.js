//Ejercicio 1: Invertir palabras
function palabra_invertida(palabra) 
{
    let palabras = palabra.split(" "); //Separamos la cadena en palabras
    
    //Invertimos cada palabra y las unimos nuevamente en una cadena
    let resultado = palabras.map(palabra => palabra.split("").reverse().join(""));
    return console.log(resultado.join(" "));//Unimos las palabras invertidas en una cadena y la mostramos en consola
}

palabra_invertida("Hola soy una cadena");
palabra_invertida("Programando ando");
palabra_invertida("Concatenación");



