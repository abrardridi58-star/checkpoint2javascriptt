function reversestring(str) {
    return str.split('').reverse().join('');
}

function countcharacters(str) {
    return str.length;
}

function capitalizewords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function findmax(arr) {
    return Math.max(...arr);
}

function findmin(arr) {
    return Math.min(...arr);
}

function sumarray(arr) {
    return arr.reduce((acc, num) => acc + num, 0);
}

function filterarray(arr, condition) {
    return arr.filter(condition);
}

function factorial(n) {
    if (n < 0) return undefined;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function isprime(num) {
    if (num <= 1) return false;
    if (num === 2) return true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let x = [0, 1];
    for (let i = 2; i < n; i++) {
        x.push(x[i - 1] + x[i - 2]);
    }
    return x;
}
