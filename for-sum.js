// ex 01
let sum = 0;
for (let i = 0; i < 9; i++) {
  console.log(i);
  sum = sum + i;
  console.log("sum inside loop ", sum);
}
console.log("sum outside : ", sum);

// ex 02
let total = 0;
for (let j = 11; j > 1; j--) {
  console.log(j);
  total = total + j;
  console.log("inside total loop : ", total);
}
console.log("total outside", total);
