//Ejercicio 2:
function num_pares(arreglo) 
{
    let nuevo_arreglo = [...new Set(arreglo)]; //Eliminamos los números repetidos del arreglo
    return console.log(nuevo_arreglo.filter(num => num % 2 === 0));
    //Filtramos los números pares y los mostramos en consola
}

num_pares([2,7,9,12,33,15,22,12,4]);
num_pares([1,2,3,4,5,6,7,2,4,6,8,6]);








