

function sumOfFirstN(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

function printTable(n) {
  console.log(`Multiplication table of ${n}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
  }
}

function digitSum(number) {
  let temp = Math.abs(number);
  let sum = 0;

  while (temp > 0) {
    let digit = temp % 10;
    sum += digit;
    temp = Math.floor(temp / 10);
  }
  return sum;
}

function isPrime(number) {
  if (number <= 1) return false;

  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      return false;
    }
  }
  return true;
}

function getFactors(number) {
  let factors = [];
  for (let i = 1; i <= number; i++) {
    if (number % i === 0) {
      factors.push(i);
    }
  }
  return factors;
}

function isArmstrong(number) {
  let original = number;
  let temp = number;
  let digits = String(number).length;
  let sum = 0;

  while (temp > 0) {
    let digit = temp % 10;
    sum += digit ** digits;
    temp = Math.floor(temp / 10);
  }
  return sum === original;
}

function checkNumber(number) {
  console.log(`\n----- Number: ${number} -----`);
  console.log(`Sum of its digits: ${digitSum(number)}`);
  console.log(`Is it an Armstrong number? ${isArmstrong(number) ? "Yes" : "No"}`);
  console.log(`Is it a prime number? ${isPrime(number) ? "Yes" : "No"}`);
  console.log(`Factors: ${getFactors(number).join(", ")}`);
}

function runProgram() {
  let number1 = 153;
  let number2 = 139;
  let number3 = 7;
  let number4 = 28;
  let number5 = 370;

  let numbers = [number1, number2, number3, number4, number5];
  document.getElementById("numbers").textContent = numbers.join(", ");

  console.clear();
  console.log("JAVASCRIPT LOOPS ASSIGNMENT");
  console.log("Sum of first 10 natural numbers:", sumOfFirstN(10));
  printTable(5);

  for (let i = 0; i < numbers.length; i++) {
    checkNumber(numbers[i]);
  }
}

document.getElementById("runBtn").addEventListener("click", runProgram);
runProgram();
