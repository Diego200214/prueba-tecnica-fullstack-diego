//Ejercicio 3:
function primosGemelos(num1, num2) {
    let parejas = [];

    for (let i = num1; i <= num2 - 2; i++)
    {
            let primo1 = true;
            let primo2 = true;
            
            // Comprobar si el primer número es primo
            if (i < 2) 
                {
                    primo1 = false;
                }
            else 
            {
                for (let j = 2; j <= Math.sqrt(i); j++) 
                {
                    if (i % j === 0) 
                        {
                            primo1 = false;
                            break;
                        }
                }
            }

        // Comprobar si el segundo número es primo
        if (i + 2 < 2) 
            {
                primo2 = false;
            } 
        else 
        {
            for (let j = 2; j <= Math.sqrt(i + 2); j++) 
            {
                if ((i + 2) % j === 0) 
                {
                    primo2 = false;
                    break;
                }
            }
        }

        // Guardar la pareja si ambos son primos
        if (primo1 && primo2)
        {
            parejas.push([i, i + 2]);
        }
    }

    return parejas.length === 0 ? 0 : parejas;
}

//console.log(primosGemelos(0, 10));
//console.log(primosGemelos(100, 150));
console.log(primosGemelos(700, 800));