// Crear una función que reciba como parámetro un array de números, hay que
// remover los valores repetidos de dicho array y retornar un nuevo array pero en
// orden inverso al ingresado.
// Ejemplo: [1, 3, 3, 5, 5] ➞ [5, 3, 1]

function eliminate(array) {
  let arr = [];
  for (let i = 0; i < array.length - 1; i++) {
    if (!arr.includes(array[i])) {
      arr.push(array[i]);
    }
  }

  return arr.reverse()
}

console.log(eliminate([1,3,3,5,5]));
