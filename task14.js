// Write a while loop that adds numbers starting from 1, but stops (using break) as soon as the sum reaches or exceeds 100
let number = 1;
while (number <= 200) {
  console.log(number);
  if (number === 100) {
    break;
  }
  number++;
  console.log("after break", number);
}
