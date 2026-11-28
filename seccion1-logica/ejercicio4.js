//Ejercicio 4:
function sumobjetivos(areglo,objetivo, indice=0, suma=0) 
{
   if(suma === objetivo)
    {
        return true;
    }

    if(indice >= areglo.length) 
    {
        return false;
    }

    if(sumobjetivos(areglo,objetivo,indice+1,suma+areglo[indice]))
    {
        return true;
    }

    return sumobjetivos(areglo,objetivo,indice+1,suma)
}

console.log(sumobjetivos([2,5,8,44,1,7], 9));
console.log(sumobjetivos([55,3,8,11,45,1], 12));
console.log(sumobjetivos([4,8,48,44,1], 11));
