// Display sum of all the odd numbers from 91 to 129.
let sum = 0;
for (let i = 91; i <= 129; i++) {
  console.log(i);
  if (i % 2 === 1) {
    console.log("odd number ", i);
    sum = sum + i;
    console.log("sum inside loop", sum);
  }
}
console.log("final sum output : ", sum);

// Display total of all the even numbers from 51 to 85.
let total = 0;
for (let j = 51; j <= 85; j++) {
  console.log(j);
  if (j % 2 === 0) {
    console.log("even number ", j);
    total = total + j;
    console.log("total inside loop ", total);
  }
}
console.log("final total output ", total);
