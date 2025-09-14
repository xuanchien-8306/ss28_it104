type Callback = (number: number) => void

const calculate = (a: number, b: number, callback: Callback) => {
    let sum = a + b;
    callback(sum);
}

const printCalculate = (number: number) => {
    console.log(number);
}
    
let a = 5
let b = 10
calculate(a,b,printCalculate);