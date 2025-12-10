let number = parseInt(prompt("Ingresa un número"));
console.log(`Número ingresado => ${number}`);
let factorial;
function myFactorial(n) {
    if (n === 1)
        return n;

    factorial = n * myFactorial(n - 1);

    return factorial;
}

console.log(myFactorial(number));