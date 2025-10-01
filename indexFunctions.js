// Crear una funciion que reciba un numero y verifique si el numero ingreasado por el usuario es un numero primo

console.log(`verifico si el numero es primo: ${esPrimo(11)}`);
function esPrimo(num) {
  if (num <= 1) return false;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
return true;
}

let verificar = esPrimo(10);

console.log(`verifico si el numero es primo: ${esPrimo(100)}`);
console.log(`verifico si el numero es primo: ${esPrimo(13)}`);
