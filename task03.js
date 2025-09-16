//Display sum of all the odd numbers from 81 to 131.
let number = 81;
let sum = 0;
while(number <= 131){
  console.log(number);
  if(number % 2 === 1){
    console.log('odd number ', number);
    sum = sum + number;
    console.log('sum inside loop ', sum);
  }
  number++;
}
console.log('final sum ', sum);

// Display total of all the even numbers from 206 to 311.
let num = 206;
let total = 0;
while(num <= 311){
  console.log(num);
  if(num % 2 === 0){
    console.log('even num ', num);
    total = total + num;
    console.log('total inside loop ', total);
  }
  num++;
}
console.log('final total ' , total);
