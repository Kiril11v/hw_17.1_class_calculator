class Calculator {
    add(num1, num2) {
        return num1 + num2;
    }

    subtract(num1, num2) {
        return num1 - num2;
    }

    multiply(num1, num2) {
        return num1 * num2;
    }

    divide(num1, num2) {
        return num1 / num2;
    }
}

const calc = new Calculator();

console.log(calc.add(99, 99));
console.log(calc.subtract(99, 99));
console.log(calc.multiply(99, 99));
console.log(calc.divide(99, 99));