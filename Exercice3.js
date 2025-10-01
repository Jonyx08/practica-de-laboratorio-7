// Crear una función que retorne un nuevo array con valores pares y positivos
// únicamente (excluyendo el cero), el nuevo array debe estar en el mismo orden
// en que encuentre los valores.
// Ejemplo: uniqueArr([10, 6, -12, 13, 5, 13]) ➞ [10, 6]


function newArray(array){
    let arr = []

    for (let i = 0; i < array.length; i++) {
        if (array[i]>0) {
            console.log(`el numero ${array[i]} es positivo`);
            arr.push([array[i]])
        } else {
            console.log(`Tu numero ${array[i]} no es positivo `);
            
        }
        
    }
    return arr
}   

console.log(newArray([12,13,-9,-8]));
